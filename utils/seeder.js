const bcrypt = require("bcrypt");
const { User, sequelize } = require("../models");

async function ensureBookingQuantityColumn() {
  const [cols] = await sequelize.query("PRAGMA table_info(booking);");
  const hasQuantity = Array.isArray(cols) && cols.some((c) => c.name === "quantity");
  if (!hasQuantity) {
    console.log("Migrasi: Menambahkan kolom quantity...");
    await sequelize.query("ALTER TABLE booking ADD COLUMN quantity INTEGER NOT NULL DEFAULT 1;");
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