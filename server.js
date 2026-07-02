//import 'dotenv/config'; (if you have "module" as your type in your package.json)
//require('dotenv').config(); cause we have "commonjs" as our type in package.json

// server.js
const express = require('express');
const { connectToMongo } = require('./db/conn');
const Victim = require('./models/Victim');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Connect to MongoDB then start server
connectToMongo().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
});

// ===== ROUTES =====

// CREATE - Save a new victim
app.post('/victims', async (req, res) => {
    try {
        const newVictim = new Victim(req.body);
        await newVictim.save();
        res.status(201).json(newVictim);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// READ - Get all victims
app.get('/victims', async (req, res) => {
    try {
        const victims = await Victim.find();
        res.json(victims);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// READ - Get one victim by ID
app.get('/victims/:id', async (req, res) => {
    try {
        const victim = await Victim.findById(req.params.id);
        if (!victim) {
            return res.status(404).json({ message: 'Victim not found' });
        }
        res.json(victim);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// UPDATE - Update a victim
app.put('/victims/:id', async (req, res) => {
    try {
        const victim = await Victim.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!victim) {
            return res.status(404).json({ message: 'Victim not found' });
        }
        res.json(victim);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE - Remove a victim
app.delete('/victims/:id', async (req, res) => {
    try {
        const victim = await Victim.findByIdAndDelete(req.params.id);
        if (!victim) {
            return res.status(404).json({ message: 'Victim not found' });
        }
        res.json({ message: 'Victim deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});