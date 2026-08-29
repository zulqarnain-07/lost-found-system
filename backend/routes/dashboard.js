const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
    const queries = {
        users: "SELECT COUNT(*) AS count FROM users",
        lost: "SELECT COUNT(*) AS count FROM lostitems WHERE is_deleted = 0",
        found: "SELECT COUNT(*) AS count FROM founditems WHERE is_deleted = 0"
    };

    db.query(queries.users, (err, usersResult) => {
        if (err) return res.status(500).send(err);

        db.query(queries.lost, (err, lostResult) => {
            if (err) return res.status(500).send(err);

            db.query(queries.found, (err, foundResult) => {
                if (err) return res.status(500).send(err);

                res.json({
                    totalUsers: usersResult[0].count,
                    totalLost: lostResult[0].count,
                    totalFound: foundResult[0].count
                });
            });
        });
    });
});

module.exports = router;