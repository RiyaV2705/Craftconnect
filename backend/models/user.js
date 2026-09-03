const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      trim: true,
    },
    mobile: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      trim: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    state: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    district: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    shopName: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    shopDescription: {
      type: DataTypes.TEXT,
      defaultValue: "",
    },
    pincode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    avatar: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    role: {
      type: DataTypes.ENUM("customer", "seller", "admin"),
      defaultValue: "customer",
    },
  },
  {
    timestamps: true,
    tableName: "users",
  }
);

// Add helper methods to maintain compatibility with existing Mongoose-like syntax
const originalFindOne = User.findOne.bind(User);
User.findOne = async function (options) {
  if (options && !options.where) {
    return originalFindOne({ where: options });
  }
  return originalFindOne(options);
};

User.findById = async function (id) {
  return User.findByPk(id);
};

User.findByIdAndUpdate = async function (id, updateData, options) {
  const user = await User.findByPk(id);
  if (!user) return null;
  await user.update(updateData);
  return user;
};

User.findByIdAndDelete = async function (id) {
  const user = await User.findByPk(id);
  if (!user) return null;
  await user.destroy();
  return user;
};

module.exports = User;