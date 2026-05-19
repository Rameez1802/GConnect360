require("dotenv").config({
  path: "./backend/.env",
});

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

/* MIDDLEWARE */
app.use(cors());

app.use(express.json({
  limit: "10mb",
}));

app.use(express.urlencoded({
  limit: "10mb",
  extended: true,
}));

/* DATABASE */
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

/* ROUTES */
app.use("/auth", require("./routes/auth"));

app.use(
  "/complaints",
  require("./routes/complaintRoutes")
);

app.use(
  "/lost-items",
  require("./routes/lostItemRoutes")
);

app.use(
  "/vehicles",
  require("./routes/vehicleRoutes")
);

app.use(
  "/parking",
  require("./routes/parkingRoutes")
);

app.use(
  "/admin",
  require("./routes/adminRoutes")
);



/* SERVER */
app.listen(process.env.PORT, "0.0.0.0", () => {
  console.log(
    `Server running on port ${process.env.PORT}`
  );
});