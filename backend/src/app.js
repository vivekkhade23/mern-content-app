const express = require("express");
const cors = require("cors");
const contentsRouter = require("./routes/contents");
const userRouter = require("./routes/login");

const bodyParser = require("express").json;

const app = express();

app.use(cors());
app.use(bodyParser());

app.use("/api/contents", contentsRouter);
app.use("/api/user", userRouter);

app.use((err, req, res, next) => {
	console.error("Unhandled error", err);
	res.status(500).json({ success: false, message: "Internal server error" });
});

module.exports = app;
