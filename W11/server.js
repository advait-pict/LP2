const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static('public'));

let users = []; // ✅ local array (no MongoDB)

// REGISTER
app.post('/register', (req, res) => {
    const user = req.body;

    if (!user.name || !user.email || !user.mobile || !user.dob ||
        !user.city || !user.address || !user.username || !user.password) {
        return res.status(400).json({ msg: "All fields required" });
    }

    const exists = users.find(u => u.username === user.username);
    if (exists) {
        return res.status(400).json({ msg: "Username already exists" });
    }

    users.push(user);
    res.json({ msg: "Registered Successfully!" });
});

// LOGIN
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    const found = users.find(u => u.username === username && u.password === password);

    if (!found) {
        return res.status(401).json({ msg: "Invalid Credentials" });
    }

    res.json({ msg: "Login Successful!" });
});

// GET USERS
app.get('/users', (req, res) => {
    res.json(users);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));