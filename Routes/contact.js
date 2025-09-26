// contact api route
import express from "express";
import { deleteContactById, getAllContact, 
    getConactById, 
    newContact,
    updateContactById, 
    getConactByUserId

} from "../Controllers/conatct.js";
import { isAuthenticated } from "../Middlewares/Auth.js";

//import { isAuthenticated } from "../Middlewares/Auth.js";

const router=express.Router();


// user contact
// @api ndsc :- creating contact
// @api method :- post
// @api endpoint :- /api/contact/new
router.post('/new', isAuthenticated, newContact); // when new (new contact) route is hit it will go to isAUthenticated, ie middleware then to newContact (function) controller runs
// ie first it will check if user is authenticated(ie logged in or not) then only it will create new contact ; middleware comes in btween route and controller



// get all contacts
router.get('/', getAllContact);


//get contact by id
router.get('/:id', getConactById); // : for dynamic route


//update contact by id
router.put('/:id', isAuthenticated, updateContactById);


// delete contact by id
router.delete('/:id', isAuthenticated, deleteContactById);

// get user specific contact
router.get("/userid/:id", getConactByUserId);
export default router;


