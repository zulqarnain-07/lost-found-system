const express = require("express");
const router = express.Router();
const db = require("../db");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET = "mysecretkey123";

/* ------------------ REGISTER ------------------ */
router.post("/register", async (req, res) => {

    const { name, email, password, phone, cnic, address } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Name, email, password required ❌"
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const role = "user";

        const sql = `
            INSERT INTO users (name, email, password, phone, cnic, address, role)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(sql, [name, email, hashedPassword, phone, cnic, address, role], (err, result) => {

            if (err) {
                console.log(err); 

                return res.status(500).json({
                    message: err.sqlMessage 
                });
            }

            res.json({
                message: "User registered successfully ✅"
                
            });
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error ❌"
        });
    }
});
/* ------------------ LOGIN ------------------ */
router.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], async (err, result) => {

        if (err) return res.status(500).json({ message: "Server error" });

        if (result.length === 0) {
            return res.status(404).json({ message: "User not found ❌" });
        }

        const user = result[0];

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({ message: "Invalid password ❌" });
        }

        const token = jwt.sign(
            {
                userid: user.userid,
                email: user.email,
                role: user.role
            },
            SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            message: "Login successful ✅",
            token,
            role: user.role
        });
    });
});

module.exports = router;