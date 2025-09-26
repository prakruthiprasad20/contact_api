import jwt, { decode } from 'jsonwebtoken'
import { User } from '../Models/User.js';


export const isAuthenticated = async (req, res, next) => {
    const token = req.header('Auth')


    //console.log("Checking token = ", token);

    if(!token) return res.json({message:"Login First"}) // if didn't get token then
   
   const decoded = jwt.verify(token, process.env.JWT); // to verify token

   const id = decoded.userId;

   let user = await User.findById(id);

   if(!user) return res.json({message:"User not found, Invalid token"})
//    console.log("token data = ", decoded)

   // to save GLOBALLY
   req.user = user; // to make user available in the req object in the controller
   next(); // to go to the next function ie controller function

}