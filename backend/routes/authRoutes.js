const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const User = require("../models/user");

const router = express.Router();

// ============================================================
// DEVELOPMENT OTP STORAGE
// ============================================================

const otpStore = new Map();

const OTP_EXPIRY_MS = 5 * 60 * 1000;

// ============================================================
// PASSWORD VALIDATION
// ============================================================

const isStrongPassword = (password) => {
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
};

// ============================================================
// GENERATE OTP
// ============================================================

const generateOtp = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

// ============================================================
// CREATE JWT
// ============================================================

const createToken = (user) => {
  return jwt.sign(
    {
      userId: user.id || user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// ============================================================
// SEND OTP
// ============================================================

router.post("/send-otp", async (req, res) => {
  try {
    const { mobile, purpose } = req.body;

    if (!mobile) {
      return res.status(400).json({
        success: false,
        message: "Mobile number is required.",
      });
    }

    if (!/^\d{10}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: "Mobile number must contain exactly 10 digits.",
      });
    }

    if (!["register", "login", "forgot-password"].includes(purpose)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP purpose.",
      });
    }

    const existingUser = await User.findOne({ mobile });

    // Registration: number must be new
    if (purpose === "register" && existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this mobile number already exists.",
      });
    }

    // Login: account must exist
    if (purpose === "login" && !existingUser) {
      return res.status(404).json({
        success: false,
        message: "No account exists with this mobile number.",
      });
    }

    // Forgot password: account must exist
    if (purpose === "forgot-password" && !existingUser) {
      return res.status(404).json({
        success: false,
        message: "No account exists with this mobile number.",
      });
    }

    const code = generateOtp();

    otpStore.set(mobile, {
      code,
      purpose,
      expiresAt: Date.now() + OTP_EXPIRY_MS,
      verified: false,
    });

    // Development OTP for now.
    // Later we will replace this with real SMS delivery.
    console.log("");
    console.log("==========================================");
    console.log("📱 CRAFTCONNECT DEVELOPMENT OTP");
    console.log(`📞 Mobile: ${mobile}`);
    console.log(`🔐 Purpose: ${purpose}`);
    console.log(`🔢 OTP: ${code}`);
    console.log("⏰ Valid for: 5 minutes");
    console.log("==========================================");
    console.log("");

    res.json({
      success: true,
      message: "OTP generated successfully.",
    });
  } catch (error) {
    console.error("SEND OTP ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while generating OTP.",
    });
  }
});

// ============================================================
// VERIFY OTP
// ============================================================

router.post("/verify-otp", (req, res) => {
  try {
    const { mobile, otp, purpose } = req.body;

    if (!mobile || !otp || !purpose) {
      return res.status(400).json({
        success: false,
        message: "Mobile number, OTP, and purpose are required.",
      });
    }

    const storedOtp = otpStore.get(mobile);

    if (!storedOtp) {
      return res.status(400).json({
        success: false,
        message: "No OTP found. Please request a new OTP.",
      });
    }

    if (storedOtp.purpose !== purpose) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP purpose.",
      });
    }

    if (Date.now() > storedOtp.expiresAt) {
      otpStore.delete(mobile);

      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new OTP.",
      });
    }

    if (storedOtp.code !== otp) {
      return res.status(400).json({
        success: false,
        message: "Incorrect OTP.",
      });
    }

    storedOtp.verified = true;

    otpStore.set(mobile, storedOtp);

    res.json({
      success: true,
      message: "OTP verified successfully.",
    });
  } catch (error) {
    console.error("VERIFY OTP ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while verifying OTP.",
    });
  }
});

// ============================================================
// REGISTER
// ============================================================

router.post("/register", async (req, res) => {
  try {
    const {
      name,
      mobile,
      password,
      address,
      city,
      district,
      state,
      pincode,
      shopName,
      shopDescription,
      role,
    } = req.body;

    // --------------------------------------------------------
    // Required fields
    // --------------------------------------------------------

    if (
      !name ||
      !mobile ||
      !password ||
      !city ||
      !state ||
      !pincode
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // --------------------------------------------------------
    // Mobile validation
    // --------------------------------------------------------

    if (!/^\d{10}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: "Mobile number must contain exactly 10 digits.",
      });
    }

    // --------------------------------------------------------
    // Password validation
    // --------------------------------------------------------

    if (!isStrongPassword(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 8 characters and contain one uppercase letter, one lowercase letter, one number, and one special character.",
      });
    }

    // --------------------------------------------------------
    // Only customer or seller can register publicly
    // --------------------------------------------------------

    if (!["customer", "seller"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Please choose whether you are a customer or seller.",
      });
    }

    // --------------------------------------------------------
    // Existing user check
    // --------------------------------------------------------

    const existingUser = await User.findOne({ mobile });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this mobile number already exists.",
      });
    }

    // --------------------------------------------------------
    // Hash password
    // --------------------------------------------------------

    const hashedPassword = await bcrypt.hash(password, 12);

    // --------------------------------------------------------
    // Create user
    // --------------------------------------------------------

    const user = await User.create({
      name: name.trim(),
      mobile,
      password: hashedPassword,
      address: address ? address.trim() : "",
      city: city.trim(),
      district: district ? district.trim() : "",
      state,
      pincode,
      shopName: shopName ? shopName.trim() : "",
      shopDescription: shopDescription ? shopDescription.trim() : "",
      avatar: "",
      role,
    });

    // --------------------------------------------------------
    // Create token
    // --------------------------------------------------------

    const token = createToken(user);

    // OTP no longer needed
    otpStore.delete(mobile);

    // --------------------------------------------------------
    // Response
    // --------------------------------------------------------

    res.status(201).json({
      success: true,
      message:
        role === "seller"
          ? "Seller account created successfully."
          : "Customer account created successfully.",
      token,
      user: {
        id: user.id || user._id,
        name: user.name,
        mobile: user.mobile,
        email: "",
        city: user.city,
        state: user.state,
        district: user.district || "",
        address: user.address || "",
        pincode: user.pincode || "",
        shopName: user.shopName || "",
        shopDescription: user.shopDescription || "",
        avatar: user.avatar,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while creating account.",
    });
  }
});

// ============================================================
// LOGIN
// ============================================================

router.post("/login", async (req, res) => {
  try {
    const { name, mobile, password } = req.body;

    if (!mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "Mobile number and password are required.",
      });
    }

    if (!/^\d{10}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: "Mobile number must contain exactly 10 digits.",
      });
    }

    const user = await User.findOne({ mobile });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "No account found with this mobile number.",
      });
    }

    // Check name if provided
    if (
      name &&
      user.name.trim().toLowerCase() !== name.trim().toLowerCase()
    ) {
      return res.status(401).json({
        success: false,
        message: "Name does not match this account.",
      });
    }

    // Check password
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password.",
      });
    }

    const token = createToken(user);

    otpStore.delete(mobile);

    res.json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user.id || user._id,
        name: user.name,
        mobile: user.mobile,
        email: "",
        city: user.city,
        state: user.state,
        district: user.district || "",
        address: user.address || "",
        pincode: user.pincode || "",
        shopName: user.shopName || "",
        shopDescription: user.shopDescription || "",
        avatar: user.avatar,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while logging in.",
    });
  }
});

// ============================================================
// RESET PASSWORD
// ============================================================

router.post("/reset-password", async (req, res) => {
  try {
    const { mobile, newPassword } = req.body;

    if (!mobile || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Mobile number and new password are required.",
      });
    }

    if (!/^\d{10}$/.test(mobile)) {
      return res.status(400).json({
        success: false,
        message: "Mobile number must contain exactly 10 digits.",
      });
    }

    if (!isStrongPassword(newPassword)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 8 characters and contain one uppercase letter, one lowercase letter, one number, and one special character.",
      });
    }

    const otpData = otpStore.get(mobile);

    if (
      !otpData ||
      otpData.purpose !== "forgot-password" ||
      !otpData.verified
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please verify the password reset OTP first.",
      });
    }

    if (Date.now() > otpData.expiresAt) {
      otpStore.delete(mobile);

      return res.status(400).json({
        success: false,
        message:
          "OTP verification has expired. Please request a new OTP.",
      });
    }

    const user = await User.findOne({ mobile });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found with this mobile number.",
      });
    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      12
    );

    user.password = hashedPassword;

    await user.save();

    otpStore.delete(mobile);

    res.json({
      success: true,
      message: "Password reset successfully.",
    });
  } catch (error) {
    console.error("RESET PASSWORD ERROR:", error);

    res.status(500).json({
      success: false,
      message:
        "Server error while resetting password.",
    });
  }
});

module.exports = router;