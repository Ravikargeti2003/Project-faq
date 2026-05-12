const express = require("express");
const cors = require("cors");

const createFAQTable = require("./models/faqModel");

const faqRoutes = require("./routes/faqRoutes");

const app = express();

app.use(cors());

app.use(express.json());


// CREATE TABLE
createFAQTable();


// ROUTES
app.use("/api/faqs", faqRoutes);


app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});