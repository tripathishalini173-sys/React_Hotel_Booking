import express from 'express';
import dotenv from 'dotenv';
import userRoutes from './routes/userRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js'
import db from './models/index.js';
import cors from 'cors'

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


// Routes
app.use('/users', userRoutes);
app.use('/booking',bookingRoutes);

// Test database connection
db.sequelize.authenticate()
    .then(() => console.log('Database connected'))
    .catch(err => console.error('Unable to connect to database:', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
