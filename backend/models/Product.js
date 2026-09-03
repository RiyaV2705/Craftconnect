const { DataTypes, Op } = require("sequelize");
const sequelize = require("../config/db");

const Product = sequelize.define(
  "Product",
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
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    artisanId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    artisanName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    shopName: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    artisanAvatar: {
      type: DataTypes.TEXT,
      defaultValue: "",
    },
    artisanLocation: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    distance: {
      type: DataTypes.STRING,
      defaultValue: "",
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    originalPrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    discount: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    rating: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    reviews: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    image: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    description: {
      type: DataTypes.TEXT,
      defaultValue: "",
    },
    materials: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
    verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    bestSelling: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    handmadeCertified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    inStock: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    tags: {
      type: DataTypes.JSON,
      defaultValue: [],
    },
  },
  {
    timestamps: true,
    tableName: "products",
  }
);

// Helper methods to match Mongoose API calls
Product.find = function (filter = {}) {
  const query = { order: [["createdAt", "DESC"]] };
  if (filter.category) {
    if (typeof filter.category === "object") {
      // Handle regex / case-insensitive search
      query.where = {
        category: {
          [Op.iLike]: filter.category.source || filter.category,
        },
      };
    } else {
      query.where = { category: filter.category };
    }
  } else if (Object.keys(filter).length > 0) {
    query.where = filter;
  }

  const promise = Product.findAll(query);
  promise.sort = function () {
    return promise;
  };
  return promise;
};

Product.findById = async function (id) {
  return Product.findByPk(id);
};

Product.findByIdAndUpdate = async function (id, updateData) {
  const product = await Product.findByPk(id);
  if (!product) return null;
  await product.update(updateData);
  return product;
};

Product.findByIdAndDelete = async function (id) {
  const product = await Product.findByPk(id);
  if (!product) return null;
  await product.destroy();
  return product;
};

module.exports = Product;