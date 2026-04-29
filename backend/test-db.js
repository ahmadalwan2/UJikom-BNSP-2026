const Sequelize = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_DATABASE,
  process.env.DB_USERNAME,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql'
  }
);

async function test() {
  try {
    await sequelize.authenticate();
    console.log('Koneksi Database BERHASIL! ✅');
    process.exit(0);
  } catch (error) {
    console.error('Koneksi Database GAGAL! ❌');
    console.error(error);
    process.exit(1);
  }
}

test();
