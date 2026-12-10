const { DataTypes } = require("sequelize");
const bcrypt = require("bcrypt");
const { User, sequelize } = require("../models");

async function ensureBookingQuantityColumn() {
  const queryInterface = sequelize.getQueryInterface();
  const columns = await queryInterface.describeTable("booking");
  if (!Object.hasOwn(columns, "quantity")) {
    console.log("Migrasi: Menambahkan kolom quantity...");
    await queryInterface.addColumn("booking", "quantity", {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    });
  }
}

async function runSeed() {
  await ensureBookingQuantityColumn();

  if (process.env.SEED_ADMIN_ENABLED !== "true") {
    return;
  }

  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  if (!email) {
    throw new Error("SEED_ADMIN_EMAIL is required to create the initial admin.");
  }

  const existingAdmin = await User.findOne({ where: { email } });
  if (existingAdmin) {
    return;
  }

  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!password || password.length < 12 || Buffer.byteLength(password) > 72) {
    throw new Error("SEED_ADMIN_PASSWORD must have at least 12 characters and at most 72 bytes.");
  }

  await User.create({
    email,
    password: await bcrypt.hash(password, 10),
    name: "Super Admin",
    role: "admin",
  });
}

module.exports = { runSeed };