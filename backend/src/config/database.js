// const Sequelieze = require("sequelize");
// const sequelize = new Sequelieze("postgres", "postgres", "1234", {
//   host: "localhost",
//   dialect: "postgres",
//   port: 5433,
//   logging: console.log,
// });

// const db = {
//   Sequelize: Sequelieze,
//   sequelize: sequelize,
// };

// module.exports = db;


module.exports = {
    HOST: process.env.DB_HOST,
    USER: process.env.DB_USER,
    PASSWORD: process.env.DB_PASS,
    DB: process.env.DB_NAME,
    operatorsAliases: 0,
    PORT: process.env.DB_PORT,
    dialect: "postgres",
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
}