const express = require("express");
const router = express.Router();
const db = require("../db");

/* ------------------ 1. GET all users ------------------ */
router.get("/", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});


/* ------------------ 2. ADD user ------------------ */
router.post("/", (req, res) => {
    const { name, email, phone, cnic, address } = req.body;

    const sql = `
        INSERT INTO users (name, email, phone, cnic, address)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [name, email, phone, cnic, address], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send("User added ✅");
    });
});

/* ------------------ 3. GET single user by ID ------------------ */
router.get("/:id", (req, res) => {
    const id = req.params.id;

    db.query("SELECT * FROM users WHERE userid = ?", [id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

/* ------------------ 4. DELETE user ------------------ */
router.delete("/:id", (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM users WHERE userid = ?", [id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send("User deleted ❌");
    });
});

module.exports = router;