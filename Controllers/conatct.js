// function of the contact api
 
import { Contact } from "../Models/Contact.js";


// get all contacts
export const getAllContact= async (req, res)=> {
    const userContact = await Contact.find();

    if(!userContact) return res.json({message: "No contsct exist...", success:false})
        
        res.json({message:"All contacts Fetched", userContact,}); // next do a route in the routes folder
}




// create new contact
export const newContact= async(req, res)=> {
    const {name, email, phone, type}= req.body;

    if(name=="" || email=="" || phone=="" || type==""){
        return res.json({message:"All fields are required", success:false})
    }

let saveContact= await Contact.create({
    name,
    email,
    phone,
    type,
    user:req.user
});

// let this saveContact be before success:true

res.json({message:"Contact created SUCCESSFULLY", saveContact, success:true});

};




//update contact by id
export const updateContactById= async(req, res)=> {
    const id=req.params.id;
    const {name, email, phone, type}= req.body;
 

    // Contact=Model Name
    let updatedContact= await Contact.findByIdAndUpdate(
        id,
        {
            name,
            email,
            phone,
            type},
            {new: true}
        );
    

    if(!updatedContact) return res.json({message: ' No Contact exist', success:false})

        //res.json({message: 'Contact updated SUCCESSFULLY...!', updatedContact, success:true});
        res.json({message: 'Contact updated SUCCESSFULLY...!', updatedContact,success:true});
// next make a route in the routes folder

};
    




// delete contact by id
export const deleteContactById= async(req, res)=> {
    const id=req.params.id;
 
    let deleteContact= await Contact.findByIdAndDelete(id);


    // Contact=Model Name
    if(!deleteContact) 
        return res.json({message: ' No Contact exist', success:false})

        //res.json({message: 'Contact updated SUCCESSFULLY...!', updatedContact, success:true});
        res.json({message: 'Contact deleted SUCCESSFULLY...!', 
            deleteContact,
            success:true
        });
// next make a route in the routes folder

};




// get contact by id
export const getConactById = async(req, res)=> {
const id=req.params.id;
//fine id in the db
const userContact=await Contact.findById(id);

if(!userContact) return res.json({message: "No contact found...", success:false });
//else
res.json({message: "Contact fetched...", userContact, success:true  });

}; // next make a route in the routes folder





// get contact by UserId ie user specific contacts
export const getConactByUserId = async(req, res)=> {
const id=req.params.id;
//fine id in the db
const userContact = await Contact.find({user:id});

if(!userContact) 
    return res.json({message: "No contact found...", success:false });
//else
res.json({message: "User Specific Contact fetched...", userContact, success:true  });

}; // next make a route in the routes folder
