
const express = require("express");
const router = express.Router();
const { registerUser, loginUser, currentUser } = require("../controllers/userController");


router.post("/register",(request,res)=>{
    res.send({message:"Register the user"});
});
router.post("/login",(request,res)=>{
    res.json({message:"login user"});
});
router.post("/current",(request,res)=>{
    res.json({message:"current user information"});
});
module.exports=router;


