import { registerSchema } from "../validators/authValidator.js";
import User from "../models/User.js";
import sendToken from "../utils/sendToken.js";

  export const register = async(req, res) => {
    const result = registerSchema.safeParse(req.body);
  
    if(!result.success) { 
        res.status(400);
        throw new Error(result.error.issues[0].message);
    }    
    const data = result.data;

    const exist = await User.findOne({email: data.email});
    if(exist) {
        res.status(409);
        throw new Error("Email already exist");
    }
    const user = await User.create(data);
    sendToken(user, 201, res);
  }
    
  export const getMe = (req, res) => {
    const user = req.user;

    res.status(200).json({
      success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,    
        }
    });
  }


export const logOut = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  res.status(200).json({ success: true, message: "Logged out"})
}