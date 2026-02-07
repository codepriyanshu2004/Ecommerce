import User from "../models/user.model.js";
import AppError from "../utils/appError.js";

const register = async () => {

  try {
    const { name, email, password } = req.body;

    const userExist = User.findOne({ email });

    if (!name || !email || !password) {
      return next(new AppError(400, "All fields are required"));
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(new AppError(400, "User already exists"));
    }

    const user = await User.create({ name, email, password });

    const token = await user.generateJwtToken();

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    next(new AppError(401, error.message));
  }

};



 const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new AppError(400, "Email and password required"));
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return next(new AppError(401, "Invalid credentials"));
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return next(new AppError(401, "Invalid credentials"));
    }

    const token = user.generateJwtToken();

     res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
      success: true,
      message: "Login successful"
    });

  } catch (error) {
    next(new AppError(401,error.message));
  }

};



const logout = (req, res,next) => {
    
  try {

   res.cookie("token", null, {
    httpOnly: true,
    expires: new Date(0)
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
    
  } catch (error) {

    next(new AppError(500,error.message))
    
  }

  
};


export {
    register,
    login,
    logout
}
