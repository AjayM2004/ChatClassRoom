import express from 'express';
const router = express.Router();
router.get("/signup",(req,res)=>{
    res.send("Hello1 from signup");
  })
router.get("/login",(req,res)=>{
    res.send("Hello1 from login");
  });
router.get("/logout",(req,res)=>{
    res.send("Hello1 from logout");
});
export default router;