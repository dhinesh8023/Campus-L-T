const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { clientOrigin } = require('./config/env');
const errorHandler = require('./middleware/errorHandler');
const { authLimiter, apiLimiter } = require('./middleware/rateLimitMiddleware');
const AppError = require('./utils/AppError');

const authRoutes = require('./routes/authRoutes');
const createItemRouter = require('./routes/itemRoutes');
const claimRoutes = require('./routes/claimRoutes');
const adminRoutes = require('./routes/adminRoutes');
const uploadRoutes = require('./routes/uploadRoutes');

const app = express();

app.use(helmet());
app.use(cors({ origin: clientOrigin, credentials: true }));
app.use(morgan('dev'));
app.use(express.json({ limit: '5mb' }));

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, status: 'ok', service: 'Campus Lost & Found 2.0 API' });
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api', apiLimiter);
app.use('/api/lost-items', createItemRouter('lost'));
app.use('/api/found-items', createItemRouter('found'));
app.use('/api/claims', claimRoutes);
app.use('/api/uploads', uploadRoutes);
app.use('/api', adminRoutes);

app.use((req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
});

app.use(errorHandler);

module.exports = app;
