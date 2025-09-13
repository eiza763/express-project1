
const asyncHandler = require("express-async-handler");
const Contacts = require("../models/contactModels");

// @desc Get all contacts
//access private
const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contacts.find(); 
  res.status(200).json(contacts);
});

// @desc Create new contact
//access private
const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("All fields are mandatory");
  }

  const contact = await Contacts.create({ name, email, phone });
  res.status(201).json(contact); 
});

// @desc Get single contact
//access private
const getContact = asyncHandler(async (req, res) => {
  const contact = await Contacts.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }
  res.status(200).json(contact);
});

// @desc Update contact
//access private
const updateContact = asyncHandler(async (req, res) => {
  const contact = await Contacts.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }
  res.status(200).json(contact);
});

// @desc Delete contact
//access private
const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contacts.findByIdAndDelete(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }
  res.status(200).json({ message: "Contact deleted successfully" });
});

module.exports = {
  getContacts,
  createContact,
  getContact,
  updateContact,
  deleteContact,
};
