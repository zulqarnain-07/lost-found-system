const express = require("express");
const router = express.Router();
const db = require("../db");
//GET ALL LOST ITEMS
router.get("/active", (req, res) => {
    db.query(
        "SELECT * FROM lostitems WHERE is_deleted = 0",
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        }
    );
});

//Get Deleted Items
router.get("/deleted", (req, res) => {
    db.query(
        "SELECT * FROM lostitems WHERE is_deleted = 1",
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        }
    );
});
//ADD LOST ITEM 
const verifyToken = require("../middleware/auth");

router.post("/", verifyToken, (req, res) => {

    const {
        title,
        description,
        category,
        color,
        location,
        datelost
    } = req.body;

    const sql = `
        INSERT INTO lostitems 
        (userid, title, description, category, color, location, datelost, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        req.user.userid,   // 🔥 AUTO USERID
        title,
        description,
        category,
        color,
        location,
        datelost,
        "lost"
    ], (err) => {

        if (err) {
            console.log(err);
            return res.status(500).json({ message: "DB error" });
        }

        res.json({ message: "Lost item added ✅" });
    });
});
//GET SINGLE LOST ITEM
router.get("/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "SELECT * FROM lostitems WHERE lostid = ?",
        [id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        }
    );
});
//DELETE LOST ITEM
// router.delete("/:id", (req, res) => {
//     const id = req.params.id;
//
    // STEP 1: delete claims FIRST
//     db.query("DELETE FROM claims WHERE lostid = ?", [id], (err1) => {
//         if (err1) {
//             return res.status(500).send(err1.sqlMessage);
//         }

//         // STEP 2: delete matches
//         db.query("DELETE FROM matches WHERE lostid = ?", [id], (err2) => {
//             if (err2) {
//                 return res.status(500).send(err2.sqlMessage);
//             }

//             // STEP 3: delete lost item
//             db.query("DELETE FROM lostitems WHERE lostid = ?", [id], (err3) => {
//                 if (err3) {
//                     return res.status(500).send(err3.sqlMessage);
//                 }

//                 res.send("Deleted successfully ✅");
//             });
//         });
//     });
// });

router.delete("/:id", (req, res) => {
    const id = req.params.id;

    db.query(
        "UPDATE lostitems SET is_deleted = 1 WHERE lostid = ?",
        [id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send("Item moved to trash 🗑️");
        }
    );
});


//UPDATE STATUS 
router.put("/:id/status", (req, res) => {
    const id = req.params.id;
    const { status } = req.body;

    db.query(
        "UPDATE lostitems SET status = ? WHERE lostid = ?",
        [status, id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send("Status updated ✅");
        }
    );
});

module.exports = router;