const { Sequelize } = require("sequelize");

function resolveDialect() {
  if (process.env.DB_DIALECT) {
    return process.env.DB_DIALECT.trim().toLowerCase();
  }
  if (process.env.DATABASE_URL || process.env.DB_HOST || process.env.DATABASE_HOST) {
    return "postgres";
  }
  return "sqlite";
}

function createSequelize() {
  const dialect = resolveDialect();

  if (dialect === "postgres" || dialect === "postgresql") {
    if (process.env.DATABASE_URL) {
      return new Sequelize(process.env.DATABASE_URL, {
        dialect: "postgres",
        logging: false,
      });
    }

    const host = process.env.DB_HOST || process.env.DATABASE_HOST || "localhost";
    const port = Number(process.env.DB_PORT || process.env.DATABASE_PORT || 5432);
    const database = process.env.DB_NAME || process.env.DATABASE_NAME || "simasu";
    const username = process.env.DB_USER || process.env.DATABASE_USER;
    const password = process.env.DB_PASSWORD || process.env.DATABASE_PASSWORD;

    if (!username || !password) {
      throw new Error("DB_USER/DATABASE_USER and DB_PASSWORD/DATABASE_PASSWORD are required for PostgreSQL.");
    }

    return new Sequelize(database, username, password, {
      host,
      port,
      dialect: "postgres",
      logging: false,
    });
  }

  return new Sequelize({
    dialect: "sqlite",
    storage: process.env.SQLITE_PATH || "simasu.db",
    logging: false,
  });
}

const sequelize = createSequelize();

module.exports = sequelize;
