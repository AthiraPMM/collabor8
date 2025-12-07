const { Sequelize } = require("sequelize");

const env = process.env.NODE_ENV;

const config = require("./db.config");

const sequelize = new Sequelize(config[env]);

(async () => {
    try {
        await sequelize.authenticate();
        console.log("🛢 Database connected!");
    } catch (error) {
        console.error("🛢 ❌ Database connection failed:", error);
    }
})();

module.exports = sequelize;
