const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/user.routes");
const eventRoutes = require("./routes/event.routes");
const regRoutes = require("./routes/registration.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/events", eventRoutes);
app.use("/registrations", regRoutes);

module.exports = app;