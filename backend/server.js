const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
const matchRoutes = require("./routes/matches");
const userRoutes = require("./routes/users");
const lostRoutes = require("./routes/lostItems");
const foundRoutes = require("./routes/foundItems");
const claimRoutes = require("./routes/claims");
const authRoutes = require("./routes/auth");
const dashboardRoutes = require("./routes/dashboard");

app.use(express.json());



app.use("/users", userRoutes);
app.use("/lostitems", lostRoutes);
app.use("/founditems", foundRoutes);
app.use("/matches", matchRoutes);
app.use("/claims", claimRoutes);
app.use("/auth", authRoutes);
app.use("/dashboard", dashboardRoutes);


app.listen(3000, () => {
    console.log("Server running on port 3000");
});