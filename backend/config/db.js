const { Sequelize } = require("sequelize");
const dotenv = require("dotenv");

dotenv.config();

const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://neondb_owner:npg_5idAOmIG2UkB@ep-restless-surf-aeh7ncrh-pooler.c-2.us-east-2.aws.neon.tech/neondb?sslmode=require";

const sequelize = new Sequelize(connectionString, {
  dialect: "postgres",
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
  logging: false,
});

module.exports = sequelize;
