const express = require ("express");
const router = express.Router();
const {getContact, getContactById, createContact, updateContact, deleteContact }= require("../controller/contactController");
const validateToken = require("../middleware/validateTokenHandler");




router.use(validateToken);


// get contact
router.route('/').get (getContact);

// getcontact by id 
router.route('/:id').get (getContactById);

// create contatc
router.route('/').post (createContact);


// update contact
router.route('/:id').put (updateContact);

// delete contact
router.route('/:id').delete (deleteContact);








module.exports =router;