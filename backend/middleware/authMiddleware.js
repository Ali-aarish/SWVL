// Auth middleware — Demo
// Checks for a token header. This is a fake check just for the demo.

module.exports = function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];
  if (!token) {
    return res.status(401).json({ message: "No token — please log in" });
  }
  // In a real app we would verify the token here.
  req.user = { id: 1, role: "passenger" }; // demo user
  next();
};
