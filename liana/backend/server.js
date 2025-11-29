const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => res.send('LIANA Backend API Running'));

// Define Routes
app.use('/api/auth', require('./routes/auth'));

// New Protected Routes
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const dataRoutes = require('./routes/dataRoutes');

app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes); // For existing /api/admin/data
const adminUserManagementRoutes = require('./routes/adminUserManagementRoutes');
app.use('/api/admin', adminUserManagementRoutes); // For /api/admin/users and /api/admin/users/:userId/role
app.use('/api/data', dataRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
