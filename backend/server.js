const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const sequelize = require("./config/db");
const { DataTypes } = require("sequelize");

const User = require("./models/user");
const Product = require("./models/Product");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");

dotenv.config();

const app = express();

/* =========================
   CORS - Dynamic Origins
========================= */

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
];

// Add Railway public domains if they exist in environment
if (process.env.RAILWAY_PUBLIC_DOMAIN) {
  allowedOrigins.push(`https://${process.env.RAILWAY_PUBLIC_DOMAIN}`);
}

// Add any additional domains from environment variable
if (process.env.ALLOWED_ORIGINS) {
  const customOrigins = process.env.ALLOWED_ORIGINS.split(",");
  allowedOrigins.push(...customOrigins);
}

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

/* =========================
   MIDDLEWARE
========================= */

app.use(express.json());

/* =========================
   CONTACT MESSAGE MODEL
========================= */

const ContactMessage = sequelize.define(
  "ContactMessage",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    reply: {
      type: DataTypes.TEXT,
      defaultValue: "",
    },
    status: {
      type: DataTypes.ENUM("unread", "read", "replied"),
      defaultValue: "unread",
    },
    repliedAt: {
      type: DataTypes.DATE,
      defaultValue: null,
    },
  },
  {
    timestamps: true,
    tableName: "contact_messages",
  }
);

ContactMessage.findById = function (id) {
  return ContactMessage.findByPk(id);
};

ContactMessage.findByIdAndUpdate = async function (id, updateData) {
  const msg = await ContactMessage.findByPk(id);
  if (!msg) return null;
  await msg.update(updateData);
  return msg;
};

ContactMessage.findByIdAndDelete = async function (id) {
  const msg = await ContactMessage.findByPk(id);
  if (!msg) return null;
  await msg.destroy();
  return msg;
};

ContactMessage.find = function () {
  const promise = ContactMessage.findAll({ order: [["createdAt", "DESC"]] });
  promise.sort = function () {
    return promise;
  };
  return promise;
};

/* =========================
   BASIC ROUTE
========================= */

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "CraftConnect Backend Running with PostgreSQL!",
  });
});

/* =========================
   AUTH ROUTES
========================= */

app.use("/api/auth", authRoutes);

/* =========================
   PRODUCT ROUTES
========================= */

app.use("/api/products", productRoutes);

/* =========================
   CONTACT - SEND MESSAGE
========================= */

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const newMessage = await ContactMessage.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Message sent successfully.",
      data: newMessage,
    });
  } catch (error) {
    console.error("❌ Contact message error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send message.",
    });
  }
});

/* =========================
   ADMIN - GET MESSAGES
========================= */

app.get("/api/contact", async (req, res) => {
  try {
    const messages = await ContactMessage.find();

    return res.json({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error("❌ Fetch contact messages error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch messages.",
    });
  }
});

/* =========================
   ADMIN - GET ONE MESSAGE
========================= */

app.get("/api/contact/:id", async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found.",
      });
    }

    return res.json({
      success: true,
      data: message,
    });
  } catch (error) {
    console.error("❌ Fetch message error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch message.",
    });
  }
});

/* =========================
   ADMIN - MARK AS READ
========================= */

app.patch("/api/contact/:id/read", async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndUpdate(req.params.id, {
      status: "read",
    });

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found.",
      });
    }

    return res.json({
      success: true,
      message: "Message marked as read.",
      data: message,
    });
  } catch (error) {
    console.error("❌ Mark read error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update message.",
    });
  }
});

/* =========================
   ADMIN - REPLY TO MESSAGE
========================= */

app.patch("/api/contact/:id/reply", async (req, res) => {
  try {
    const { reply } = req.body;

    if (!reply || !reply.trim()) {
      return res.status(400).json({
        success: false,
        message: "Reply cannot be empty.",
      });
    }

    const message = await ContactMessage.findByIdAndUpdate(req.params.id, {
      reply: reply.trim(),
      status: "replied",
      repliedAt: new Date(),
    });

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found.",
      });
    }

    return res.json({
      success: true,
      message: "Reply saved successfully.",
      data: message,
    });
  } catch (error) {
    console.error("❌ Reply error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save reply.",
    });
  }
});

/* =========================
   ADMIN - DELETE MESSAGE
========================= */

app.delete("/api/contact/:id", async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndDelete(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found.",
      });
    }

    return res.json({
      success: true,
      message: "Message deleted successfully.",
    });
  } catch (error) {
    console.error("❌ Delete message error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete message.",
    });
  }
});

/* =========================
   SERVER
========================= */

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ PostgreSQL Connected Successfully via Sequelize!");

    // Sync models with PostgreSQL tables and add missing columns
    await sequelize.sync({ alter: true });
    console.log("✅ All Database Tables Synced & Columns Altered Successfully!");

    console.log("✅ CORS allowed origins:", allowedOrigins);

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ PostgreSQL Connection / Sync Failed:");
    console.error(error);
    process.exit(1);
  }
};

startServer();

