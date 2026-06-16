// Environment config — Demo
// Central place for settings. In a real app these come from a .env file.

module.exports = {
  PORT: process.env.PORT || 5000,
  DB_URL: process.env.DB_URL || "demo://in-memory",
  JWT_SECRET: process.env.JWT_SECRET || "demo-secret",
};
