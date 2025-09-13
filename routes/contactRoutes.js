const express = require("express");
const router = express.Router();

const { 
  getContacts, 
  createContact, 
  getContact,
  updateContact, 
  deleteContact 
} = require("../controllers/contactControllers"); 

const validateToken = require("../middleware/validateTokenHandler");

// Protected Routes
router.route("/")
  .get(validateToken, getContacts)       
  .post(validateToken, createContact);   

router.route("/:id")
  .get(validateToken, getContact)        
  .put(validateToken, updateContact)     
  .delete(validateToken, deleteContact); 

module.exports = router;

{/*const express = require("express");
const router = express.Router();

const { 
  getContacts, 
  createContact, 
  getContact,
  updateContact, 
  deleteContact 
} = require("../Controllers/contactControllers");

// @route   GET /api/contacts
// @route   POST /api/contacts
router.route("/")
  .get(getContacts)       // Get all contacts
  .post(createContact);   // Create new contact

// @route   GET /api/contacts/:id
// @route   PUT /api/contacts/:id
// @route   DELETE /api/contacts/:id
router.route("/:id")
  .get(getContact)        // Get single contact by ID
  .put(updateContact)     // Update contact
  .delete(deleteContact); // Delete contact

module.exports = router;*/}
