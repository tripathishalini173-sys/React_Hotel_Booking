import sequelize from '../config/db.js';
import User from './userModel.js';

const db = {
    sequelize,
    User
};

// Sync database (optional: in dev mode)
db.sequelize.sync()
    .then(() => console.log('Database synced'))
    .catch(err => console.error('Error syncing database:', err));

export default db;
