const jwtService = require("../lib/jwt.service");
const userModel = require("../models/user.model");

module.exports = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const accessToken = authHeader.split(" ")[1];

    const payload = jwtService.parseToken(accessToken);
    if (!payload?.user_id) {
      return res.status(401).json({ message: "Invalid token" });
    }

    const user = await userModel
      .findById(payload.user_id)
      .select("-password");

    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }


    req.user = user;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};
