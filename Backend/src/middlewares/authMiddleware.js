import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const protect = async (req, res, next) => {
  const token = req.cookies.token;
 
  if (!token) {
    res.status(401);
    throw new Error("Not authorized, please login");
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);

  } catch (error) {

    res.status(401);

    throw new Error("Not authorized, invalid token");
  }

  const user = await User.findById(decoded.id);

    if(!user || user.isActive === false){
      res.status(401);
      throw new Error("Not authorized, invalid token")
    }
      req.user = user;
      
      next();
}  