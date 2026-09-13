const adminMiddleware = (req, res, next) => {
  console.log("Admin middleware invoked for user:", req.user?.email);
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Admin access required.",
    });
  }

  next();
};

export default adminMiddleware;