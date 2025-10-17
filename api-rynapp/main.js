const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const cors = require('cors');
const crypto = require('crypto');

// Dummy user credentials
const users = {
    "user1@gmail.com": "password1",
    "user2@gmail.com": "password2",
};

// Enriched user data (with detail)
const user = [
    {
        id: 0,
        name: "Aldi Vebrian",
        age: 23,
        email: "user1@gmail.com",
        address: "Jl. Merdeka No.1, Teluknaga",
        createdAt: "08-Apr-2022"
    },
    {
        id: 1,
        name: "Gathan Al Faqih",
        age: 22,
        email: "user2@gmail.com",
        address: "Jl. Kelor No.2, Pasar Kemis",
        createdAt: "10-Apr-2022"
    }
];

// Enriched product data (with detail)
const product = [
    {
        id: 0,
        name: "Jack Daniels Whisky",
        brand: "Jack Daniels",
        price: 850000,
        stock: 15,
        description: "Whisky premium dari Amerika Serikat dengan cita rasa khas dan kualitas terbaik",
        createdAt: "01-Aug-2021"
    },
    {
        id: 1,
        name: "Martell XO",
        brand: "Martell",
        price: 4350000,
        stock: 20,
        description: "Cognac mewah dengan perpaduan rasa buah dan rempah yang elegan",
        createdAt: "05-Aug-2021"
    }
];

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Login endpoint
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const userPassword = users[email];

    if (userPassword === password) {
        return res.status(200).json({
            token: generateSecureRandomString(100),
            user,
            product
        });
    }

    res.status(401).json({ message: "Email atau password anda salah" });
});

// Get user detail by ID (index)
app.get('/user/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id < 0 || id >= user.length) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json(user[id]);
});

// Get product detail by ID (index)
app.get('/product/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id < 0 || id >= product.length) {
        return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product[id]);
});

// Start server
app.listen(port, () => {
    console.log(`Express app listening at http://localhost:${port}`);
});

// Token generator
function generateSecureRandomString(length) {
    return crypto.randomBytes(Math.ceil(length / 2))
        .toString('hex')
        .slice(0, length);
}
