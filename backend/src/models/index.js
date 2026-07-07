const database = require("../config/database");
const Sequelize = require("sequelize");

// console.log("Database configuration:", database);

const sequelize = new Sequelize(database.DB, database.USER, database.PASSWORD, {
  host: database.HOST,
  dialect: database.dialect,
  operatorsAliases: database.operatorsAliases,
  port: database.PORT,
  // logging:console.log,
  // logging:false,
  pool: {
    max: database.pool.max,
    min: database.pool.min,
    acquire: database.pool.acquire,
    idle: database.pool.idle,
  },
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.user = require("./user.model")({ sequelize, Sequelize });
db.todo = require("./todo.model")({ sequelize, Sequelize });

module.exports = db;
