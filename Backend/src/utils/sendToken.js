import jwt from "jsonwebtoken";

const sendToken = (user, statusCode, res) => {

  const token = jwt.sign(
  { id: user._id },                                  
  process.env.JWT_SECRET,                            
  { expiresIn: process.env.JWT_EXPIRES_IN }           
);

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: process.env.NODE_ENV === "production",
  });

  res.status(statusCode).json({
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

export default sendToken;