// if "register" then wht shd be done etc...


import express from "express";
import { register, login } from '../Controllers/user.js'

const router= express.Router();


// user register
// @api ndsc :- user register
// @api method :- post
// @api endpoint :- /api/user/register
router.post('/register', register);


// user register
// @api ndsc :- user login
// @api method :- post
// @api endpoint :- /api/user/login
router.post('/login', login);

export default router