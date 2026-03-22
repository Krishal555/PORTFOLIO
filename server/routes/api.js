const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// @route   POST api/messages
// @desc    Send a message
router.post('/messages', async (req, res) => {
    const { name, email, subject, message } = req.body;

    try {
        const newMessage = new Message({
            name,
            email,
            subject,
            message
        });

        await newMessage.save();
        res.status(201).json({ success: true, message: 'Message sent successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/projects
// @desc    Get all projects (optional, could be hardcoded in frontend or stored in DB)
router.get('/projects', async (req, res) => {
    // For now, return a success message or placeholder
    res.json({ message: "Projects API endpoint" });
});

module.exports = router;
