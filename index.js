const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());


const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (authHeader !== 'fha5HpDXSXSjKU0QCbdXiz1a') {
        return res.status(401).json({ message: "Unauthorized" });
    }

    next();
};

const tokenMiddleware = (req, res, next) => {
    if (req.method !== 'GET') {
        const token = req.headers.token;

        if (token !== 'HIZe4D32twWOUP9h0I1IVTlr') {
            return res.status(403).json({ message: "Invalid token" });
        }
    }

    next();
};

app.get('/users', authMiddleware, (req, res) => {
    res.json(users);
});

app.get('/users/:id', authMiddleware, (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
});

app.post('/users', authMiddleware, tokenMiddleware, (req, res) => {
    const { name, email } = req.body;

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json(newUser);
});

app.put('/users/:id', authMiddleware, tokenMiddleware, (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    res.json(user);
});

app.delete('/users/:id', authMiddleware, tokenMiddleware, (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    const deletedUser = users.splice(index, 1);

    res.json({
        message: "User deleted",
        user: deletedUser[0]
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});