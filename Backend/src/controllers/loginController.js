import { loginSchema } from "../validators/loginSchema.js";
import sendToken from "../utils/sendToken.js";
import User from "../models/User.js";

export const login = async(req, res) => {
    const result = loginSchema.safeParse(req.body);

    if(!result.success) { 
        res.status(400);
        throw new Error(result.error.issues[0].message);
    }

    const data = result.data;

    const user  = await User.findOne({email: data.email}).select("+password");
    if(!user ) {
      res.status(401);
      throw new Error ("Invalid email or password");
    }

    const isMatch = await user.comparePassword(data.password);

    if(!isMatch) {
      res.status(401);
      throw new Error ("Invalid email or password");
    }

    if (!user.isActive) { 
      res.status(403);
      throw new Error ("Account is disabled"); 
    }

    sendToken(user, 200, res);
}