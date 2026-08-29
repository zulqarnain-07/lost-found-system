const express = require("express");
const router = express.Router();
const db = require("../db");

/* ---------------------------------------------------
   SCORE LOGIC (used in both queries)
--------------------------------------------------- */
const scoreLogic = `
(
    CASE WHEN l.category = f.category THEN 40 ELSE 0 END +

    CASE WHEN ABS(DATEDIFF(l.datelost, f.datefound)) <= 5 THEN 40 ELSE 0 END +

    CASE WHEN l.color LIKE CONCAT('%', f.color, '%') 
          OR f.color LIKE CONCAT('%', l.color, '%') 
    THEN 30 ELSE 0 END +

    CASE WHEN l.title LIKE CONCAT('%', f.title, '%') 
          OR f.title LIKE CONCAT('%', l.title, '%') 
    THEN 15 ELSE 0 END
)
`;


// Global Matches
router.get("/", (req, res) => {

    const sql = `
      SELECT *
FROM (
    SELECT 
        l.lostid,
        f.foundid,

        l.title AS lost_item,
        l.description AS lost_description,
        l.category AS lost_category,
        l.color AS lost_color,
        l.datelost,

        f.title AS found_item,
        f.description AS found_description,
        f.category AS found_category,
        f.color AS found_color,
        f.datefound,

        ROUND((
            (
                CASE WHEN l.category = f.category THEN 40 ELSE 0 END +
                CASE WHEN ABS(DATEDIFF(l.datelost, f.datefound)) <= 5 THEN 40 ELSE 0 END +
                CASE WHEN l.color LIKE CONCAT('%', f.color, '%') 
                     OR f.color LIKE CONCAT('%', l.color, '%') 
                THEN 30 ELSE 0 END +
                CASE WHEN l.title LIKE CONCAT('%', f.title, '%') 
                     OR f.title LIKE CONCAT('%', l.title, '%') 
                THEN 15 ELSE 0 END
            ) / 125
        ) * 100, 2) AS score

    FROM lostitems l
    JOIN founditems f
    WHERE l.is_deleted = 0
      AND f.is_deleted = 0
) AS ranked
WHERE score > 70
ORDER BY score DESC;
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

module.exports = router;