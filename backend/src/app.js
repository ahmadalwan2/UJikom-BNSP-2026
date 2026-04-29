require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('src/public/uploads'));

const userRouter = require('./api/user/router');
const categoryRouter = require('./api/category/router');
const productRouter = require('./api/product/router');
const orderRouter = require('./api/order/router');
const orderDetailRouter = require('./api/orderDetail/router');
const provinceRouter = require('./api/province/router');
const regencyRouter = require('./api/regency/router');
const districtRouter = require('./api/district/router');

app.use('/api/users', userRouter);
app.use('/api/categorys', categoryRouter);
app.use('/api/products', productRouter);
app.use('/api/orders', orderRouter);
app.use('/api/orderDetails', orderDetailRouter);
app.use('/api/provinces', provinceRouter);
app.use('/api/regencys', regencyRouter);
app.use('/api/districts', districtRouter);

// Global Error Handler for Multer
app.use((err, req, res, next) => {
  if (err instanceof require('multer').MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Ukuran file terlalu besar. Maksimal 5MB.' });
    }
    return res.status(400).json({ error: err.message });
  } else if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
module.exports = app;
