// logic to save data on db


import { User } from '../Models/User.js';
import bcrypt from 'bcryptjs'; /// to hash the password or sensitive data
import jwt from 'jsonwebtoken'; // to create token for user
// token stores user's information in encrypted way


export const register =  async (req, res) => {
    console.log("prinitng the data = ",req.body)
    // res.json({message:'getting data from req.body', data:req.body})

    const {name, email, password}=req.body;

    if(name == "" || email == "" || password == "")
return res.json({ message: " All fields are required"});

// to have unique emails for individuals
let user= await User.findOne({email})
if(user) 
    return res.json({message: "User Already Exist....!", success: false})


const hashPassword= await bcrypt.hash(password, 10) // to hash the password before user registers

    user = await User.create({ name, email, password: hashPassword }); // user gets registered

res.json({message:"user created SUCCESSFULLY.....!", success:true, user});


};


// login function

export const login = async (req, res) => {
    const { email, password } = req.body;


 if(email == "" || password == "")
return res.json({ message: " All fields are required"});

const user=await User.findOne({email});

if(!user) return res.json({message:"User not found...!", success:false })

const validPassword= await bcrypt.compare(password, user.password);


if(!validPassword) return res.json({message:"Invalid Password...!", success:false });



const token=jwt.sign({userId:user._id }, process.env.JWT , {
   expiresIn:'1d'
})


res.json({message:`WELCOME ${user.name}`, token, success:true, user });
// res.json({message:"Login Successfull...! WELCOME", success:true});

}