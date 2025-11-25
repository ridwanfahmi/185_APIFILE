const db = require('../models');

async function connectDatabase() {
    try {
        await db.sequelize.authenticate();
        console.log('Database connected successfully');

        await db.Sequelize.sync({ alter: true });
        console.log('Database synchronized');
    
    } catch (err) {
        console.error('Database connection failed', err.massage);
        process.exit(1);
    }
    
}

module.exports = connectDatabase;