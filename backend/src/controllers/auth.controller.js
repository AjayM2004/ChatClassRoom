import User from "../models/User.js";
import bcrypt from "bcryptjs";
import {generateToken} from "../lib/util.js";
export const signup = async (req,res)=>{
  const {fullName,email,password} = req.body;
  try {
     if(!fullName || !email || !password){
      return res.status(400).json({message:"All fields are required"});
     }
     if(password.length < 6){
        return res.status(400).json({message:"Password must be at least 6 characters long"});
     }
     const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if(!emailRegex.test(email)){
        return res.status(400).json({message:"Invalid email format"});
      }
      const user = await User.findOne({email});
      if(user) return res.status(400).json({message:"Email already in use"});
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password,salt);
      const newUser = new User({
        fullName,
        email,
        password:hashedPassword
      });
      if(newUser)
      {
        generateToken(newUser._id,res);
        await newUser.save();
        res.status(201).json({
          _id:newUser._id,
          fullName:newUser.fullName,
          email:newUser.email,
          profilePic:newUser.profilePic
        })
      }
      else
      {
        return res.status(400).json({message:"Failed to create user"});
      }
      // send a welcome email to the user (todo)
  } catch (error) {
    console.log("Error during signup:", error);
    return res.status(500).json({message:"Internal server error"});
  }
}
export const login = async (req,res)=>{
  res.send("Login endpoint");
}
export const logout = async (req,res)=>{
  res.send("Logout endpoint");
}