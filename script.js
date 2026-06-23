const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware configuration
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // This automatically reads and hosts your index.html file

// In-memory "Database" starting fresh and completely empty
let leads = [];

// 1. READ Route: Get all active pipeline leads
app.get('/api/leads', (req, res) => {
    res.json(leads);
});

// 2. CREATE Route: Insert a new submission (Simulating website contact form)
app.post('/api/leads', (req, res) => {
    const { name, email, source } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: "Name and Email are required fields" });
    }
    const newLead = {
        id: Date.now(), // Uses timestamps to guarantee completely unique IDs
        name,
        email,
        source: source || "Website Form",
        status: "New",
        notes: []
    };
    leads.push(newLead);
    res.status(201).json(newLead);
});

// 3. UPDATE Route: Change a lead's status step
app.patch('/api/leads/:id/status', (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const lead = leads.find(l => l.id === id);
    
    if (!lead) return res.status(404).json({ error: "Lead profile not found" });
    
    lead.status = status;
    res.json(lead);
});

// 4. APPEND Route: Append a text action note to a lead
app.post('/api/leads/:id/notes', (req, res) => {
    const id = parseInt(req.params.id);
    const { note } = req.body;
    const lead = leads.find(l => l.id === id);
    
    if (!lead) return res.status(404).json({ error: "Lead profile not found" });
    if (!note) return res.status(400).json({ error: "Note content cannot be empty" });
    
    lead.notes.push(note);
    res.json(lead);
});

// Start listening for web requests
app.listen(PORT, () => {
    console.log(`\n🚀 CRM App is fully operational!`);
    console.log(`👉 Open your web browser and go to: http://localhost:${PORT}\n`);
});