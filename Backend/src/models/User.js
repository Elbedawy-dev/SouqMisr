import bcrypt from "bcryptjs";
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true
  },

  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: [true, "Password is required"],
    select: false,
    minlength: [8, "Password must be at least 8 characters long"],
},

  phone: {
    type: String,
    required: [true, "Phone is required"],
    match: [/^01[0125][0-9]{8}$/, "Invalid phone number"],
    trim: true
},

  role: {
    type: String,
    enum: ["customer", "admin"],
    default: "customer"
},

  isActive: { 
    type: Boolean, 
    default: true 
}
}, { timestamps: true });

userSchema.pre('save', async function () {
  if(!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12)
})

userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password)
} 

const User = mongoose.model("User", userSchema);
export default User;