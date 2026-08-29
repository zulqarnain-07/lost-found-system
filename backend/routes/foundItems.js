const express = require("express");
const router = express.Router();
const db = require("../db");
const verifyToken = require("../middleware/auth");
/* ------------------ GET ALL FOUND ITEMS ------------------ */
router.get("/", (req, res) => {
    db.query("SELECT * FROM founditems", (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

//GET ALL Found ITEMS
router.get("/active", (req, res) => {
    db.query(
        "SELECT * FROM founditems WHERE is_deleted = 0",
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        }
    );
});

//Get Deleted Found Items
router.get("/deleted", (req, res) => {
    db.query(
        "SELECT * FROM founditems WHERE is_deleted = 1",
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        }
    );
});
/* ------------------ ADD FOUND ITEM ------------------ */
router.post("/", verifyToken, (req, res) => {

    const {
        title,
        description,
        category,
        color,
        location,
        datefound
    } = req.body;

    const sql = `
        INSERT INTO founditems 
        (userid, title, description, category, color, location, datefound, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        req.user.userid, 
        title,
        description,
        category,
        color,
        location,
        datefound,
        "found"
    ], (err) => {

        if (err) {
            console.log(err);
            return res.status(500).json({ message: "DB error" });
        }

        res.json({ message: "Found item added ✅" });
    });
});

/* ------------------ GET SINGLE FOUND ITEM ------------------ */
router.get("/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "SELECT * FROM founditems WHERE foundid = ?",
        [id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        }
    );
});

/* ------------------ DELETE FOUND ITEM ------------------ */
router.delete("/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "UPDATE founditems SET is_deleted = 1 WHERE foundid = ?",
        [id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send("Item moved to trash 🗑️");
        }
    );
});


/* ------------------ UPDATE STATUS ------------------ */
router.put("/:id/status", (req, res) => {
    const id = req.params.id;
    const { status } = req.body;

    db.query(
        "UPDATE founditems SET status = ? WHERE foundid = ?",
        [status, id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send("Status updated ✅");
        }
    );
});

module.exports = router;