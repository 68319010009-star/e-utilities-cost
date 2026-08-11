const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'e_utilities_cost',
  process.env.DB_USER || 'app_user',
  process.env.DB_PASSWORD || 'app_pass',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mariadb',
    port: process.env.DB_PORT || 3306,
    logging: false,
  }
);

module.exports = sequelize;