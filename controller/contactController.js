
const asyncHandler= require("express-async-handler")
const express = require ("express");
const Contact = require("../models/contactModel");

//@desc get all contacts 
// @route Get /Api/contacts
//@acess private

const getContact = asyncHandler(async (req, res)=> {
    const contacts= await Contact.find({user_id: req.user_id});
    res.status(200).json(contacts);
});

//@desc get  contact by id 
// @route Get /Api/contacts/id
//@acess private

const getContactById = asyncHandler(async(req, res)=> {
    const contacts= await Contact.findById(req.params.id);
    if(!contacts){
        res.status(404);
        throw new Error("Conatct npot found");
        
    }
    res.status(200).json(contacts);
});


//@desc Post  contact 
// @route post /Api/contacts
//@acess private

const createContact= asyncHandler(async(req, res)=> {
    console.log("The request body is :" ,req.body);
    const {name , email, phone} = req.body;
    if(!name || !email ||!phone ){
        res.status(404);
        throw new Error ("All fields are mandatory ");
    }
    const contacts= await Contact.create({
        name, 
        email,
        phone,
        user_id: req.user.id
    });
    
    res.status(201).json(contacts);
});

//@desc update  contact 
// @route put /Api/contacts/id
//@acess private

const updateContact=asyncHandler( async(req, res)=> {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error ("Contact not found");

    }
    const updatedContact= await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new: true}
    );


    res.status(200).json(updatedContact)
});

//@desc delete  contact 
// @route delete /Api/contacts/id
//@acess private


const deleteContact= asyncHandler(async(req, res)=> {
    const contact = await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Conatct not found");
    }
    await Contact.deleteOne({_id: req.params.id});

    res.status(200).json(contact);



    
});




module.exports={
    getContact,
    getContactById,
    createContact,
    updateContact,
    deleteContact


}