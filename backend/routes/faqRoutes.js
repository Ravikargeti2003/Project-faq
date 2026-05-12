const express = require("express");

const router = express.Router();

const {
  addFAQ,
  getFAQs,
  deleteFAQ,
  updateFAQ,
} = require("../controllers/faqController");



router.post("/add", addFAQ);

router.get("/all", getFAQs);

router.delete("/delete/:id", deleteFAQ);

router.put("/update/:id", updateFAQ);

module.exports = router;