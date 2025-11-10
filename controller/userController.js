


const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
//@desc  register user 
// @route post/Api/users/register
//@acess public

const registerUser = asyncHandler(async (req,res)=>{
    const {username, email, password}= req.body;
    if(!username || !password || !email){
        res.status(400);
        throw new Error ("All Fields are mandatory ");

    }
    const userAvailable = await User.findOne({email});
    if(userAvailable){
        res.status(400);
        throw new Error("User already registered");
        
    }
    // hash password 
    const hashPassword = await bcrypt.hash(password,10);
    console.log("Hash Password",hashPassword);

    const user = await  User.create({
        username,
        email, 
        password: hashPassword,
    });
    console.log(`User Created ${user}`);
    if(user){
        res.status(201).json({
            _id: user.id, email: user.email
        });
    }else{
        res.status(400);
        throw new Error("User data is not valid");

    }

    res.json({message: "Register the user"});
});


//@desc  login user 
// @route post/Api/users/login
//@acess public

const loginUser= asyncHandler(async (req,res)=>{
    const  { email, password}= req.body;
    if(!email || !password){
        throw new Error("All fileds are madatory");
    }
    const user = await User.findOne({email});
    // comapre password eith haspassword 
    if(user&& (await bcrypt.compare(password, user.password))){
        const accessToken = jwt.sign({
            user: {
                username: user.username,
                email: user.email,
                id: user.id,


            },

        },
        process.env.ACCESS_TOKEN_SECRET,
        {expiresIn: "15m"}

    );
        res.status(200).json({accessToken});
    }else{
        res.status(401);
        throw new Error ("EMail or Password is not valid");

    }

});


//@desc  get current  user 
// @route get/Api/users/current
//@acess private


const currentUser= asyncHandler(async (req,res)=>{
    res.json(req.user);
});





module.exports ={
    registerUser,
    loginUser,
    currentUser,
  

}