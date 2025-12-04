import express from 'express';
const router = express.Router();
router.get("/send",(req,res)=>{
  res.send("Hello from send message");
});
router.get("/receive",(req,res)=>{
  res.send("Hello from receive message");
});
export default router;