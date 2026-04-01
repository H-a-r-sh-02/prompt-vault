const express = require("express");
const authRoute = require("./routes/auth.route");
const promptRoute = require("./routes/prompt.route");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoute);
app.use("/api", promptRoute);

module.exports = app;
