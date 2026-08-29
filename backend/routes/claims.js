const express = require("express");
const router = express.Router();
const db = require("../db");

/* ------------------ GET ALL CLAIMS ------------------ */
router.get("/", (req, res) => {
    db.query("SELECT * FROM claims", (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

/* ------------------ ADD CLAIM ------------------ */
router.post("/", (req, res) => {

    const { lostid, foundid, userid, status } = req.body;

    const sql = `
        INSERT INTO claims (lostid, foundid, userid, status)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [lostid, foundid, userid, status], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send("Claim added ✅");
    });
});

/* ------------------ GET ALL CLAIMS (DETAILED) ------------------
   Added for the admin Claims tab and the found.html claim button —
   joins claims with lost/found items and the claiming user so the
   UI can show real titles/names instead of bare IDs.
   Registered BEFORE "/:id" so "detailed" isn't swallowed as an id.
------------------------------------------------------------------ */
router.get("/detailed", (req, res) => {
    const sql = `
        SELECT
            c.claimid,
            c.status,
            c.lostid,
            c.foundid,
            c.userid,
            l.title       AS lost_title,
            l.description AS lost_description,
            f.title       AS found_title,
            f.description AS found_description,
            f.location    AS found_location,
            u.name        AS claimant_name,
            u.email       AS claimant_email
        FROM claims c
        LEFT JOIN lostitems  l ON c.lostid  = l.lostid
        LEFT JOIN founditems f ON c.foundid = f.foundid
        LEFT JOIN users      u ON c.userid  = u.userid
        ORDER BY c.claimid DESC
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

/* ------------------ GET SINGLE CLAIM ------------------ */
router.get("/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "SELECT * FROM claims WHERE claimid = ?",
        [id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json(result);
        }
    );
});

/* ------------------ DELETE CLAIM ------------------ */
router.delete("/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM claims WHERE claimid = ?",
        [id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send("Claim deleted ❌");
        }
    );
});

/* ------------------ UPDATE CLAIM STATUS ------------------ */
router.put("/:id/status", (req, res) => {

    const id = req.params.id;
    const { status } = req.body;

    db.query(
        "UPDATE claims SET status = ? WHERE claimid = ?",
        [status, id],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.send("Claim status updated ✅");
        }
    );
});

module.exports = router;