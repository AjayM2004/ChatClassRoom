import jwt from "jsonwebtoken";
export const generateToken = (userId,res)=>{
   // Generate JWT token
    const token = jwt.sign({id:userId},process.env.JWT_SECRET,{
        expiresIn:"7d"});
    res.cookie('jwt',token,{
        maxAge:7*24*60*60*1000,//7 days
        httpOnly:true,// prevent xss attacks:cross-site scripting
        sameSite:"strict",// csrf attacks
        secure:process.env.NODE_ENV==="production"
    });
    return token;
    }
