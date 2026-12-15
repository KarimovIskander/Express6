import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

export const seq = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_NAME || './database.sqlite',
  logging: false,
});

export default seq;