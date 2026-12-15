import express from 'express';
import dotenv from 'dotenv';
import { seq } from './config/db';
import './models'; 

import userRoutes from './routes/userRoutes';
import categoryRoutes from './routes/categoryRoutes';
import productRoutes from './routes/productRoutes';
import orderRoutes from './routes/orderRoutes';
import orderItemRoutes from './routes/orderItemRoutes';
import reviewRoutes from './routes/reviewRoutes';
import { errorHandler } from './middlewares/errorMiddleware';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/order-items', orderItemRoutes);
app.use('/api/reviews', reviewRoutes);

app.use(errorHandler);

const start = async () => {
  try {
    await seq.authenticate();
    console.log('✅ Подключение к БД успешно.');

    await seq.sync({ alter: true });
    console.log('✅ Модели синхронизированы с БД.');

    app.listen(PORT, () => {
      console.log(`🚀 Сервер запущен на порту ${PORT}`);
    });
  } catch (e) {
    console.error('❌ Ошибка при запуске сервера:', e);
  }
};

start();