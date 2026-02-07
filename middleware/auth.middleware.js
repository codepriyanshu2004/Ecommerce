import jwt from "jsonwebtoken";
import ApiError from "../utils/appError.js";
import User from "../models/user.model.js";

const isLoggedIn = async (req, res, next) => {
  try {
   
    const token = req.cookies?.token;

    if (!token) {
      return next(new ApiError(401, "Login required"));
    }

  
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

  
    const user = await User.findById(decoded.id);

    if (!user) {
      return next(new ApiError(401, "User not found"));
    }

    // 4 attach user to request
    req.user = user;

    next(); //  user is authenticated

  } catch (error) {
    return next(new ApiError(401, "Invalid or expired token"));
  }
};

export default isLoggedIn;
