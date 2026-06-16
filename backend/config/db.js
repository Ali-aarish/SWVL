// Database config — Demo
// No real database yet. This just pretends to connect so the structure is clear.

async function connectDB() {
  console.log("📦 (demo) Using in-memory data — no real database connected.");
  // Later: connect to MongoDB / PostgreSQL here.
  return true;
}

module.exports = connectDB;
