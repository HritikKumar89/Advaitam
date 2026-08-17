const Lead = require("../models/Lead");

const createLead = async (req, res) => {
  try {
    const { name, email, phone, type, projectInterest, message } = req.body;
    if (!name || !email || !phone || !type) {
      return res.status(400).json({ message: "Name, email, phone, and type are required" });
    }
    const lead = await Lead.create({ name, email, phone, type, projectInterest, message });
    res.status(201).json({ message: "Thank you! Our team will reach out shortly.", lead });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createLead };
