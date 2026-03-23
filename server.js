// server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const db = require('./src/config/db'); // mysql2/promise pool
const authenticate = require('./src/middleware/authMiddleware');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");
// === Import routes ===
const bannerRoutes = require('./src/routes/bannerRoutes');
const postRoutes = require('./src/routes/postRoutes');
const topicRoutes = require('./src/routes/topicRoutes');
const productRoutes = require('./src/routes/productRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');
const brandRoutes = require('./src/routes/brandRoutes');
const contactRoutes = require('./src/routes/contactRoutes');
const pageRoutes = require('./src/routes/pageRoutes');
const linkRoutes = require('./src/routes/linkRoutes');
const orderRoutes = require('./src/routes/orderRoutes');
const orderDetailRoutes = require('./src/routes/orderDetailRoutes');
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');
const uploadRoutes = require('./src/routes/uploadRoutes');
const productUploadRoutes = require('./src/routes/productUploadRoutes');

// === Use routes ===
app.use('/api/banners', bannerRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/topics', topicRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/brands', brandRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/links', linkRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/order-details', orderDetailRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', authenticate, userRoutes); // chỉ truy cập khi có token
app.use('/uploads', express.static('uploads'));
app.use('/api/products', productUploadRoutes);

app.use('/api/upload', uploadRoutes);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// Default route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// === Start server với async/await ===
(async () => {
  try {
    // Test kết nối DB
    await db.query('SELECT 1');
    console.log('Connected to MySQL database.');

    // Start server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('DB connection failed:', err);
    process.exit(1);
  }
})();