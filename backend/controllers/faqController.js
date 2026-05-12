const connectDB = require("../config/db");


// ADD FAQ
exports.addFAQ = async (req, res) => {
  try {
    const { question, answer } = req.body;

    if (!question || !answer) {
      return res.status(400).json({
        message: "Question and Answer required",
      });
    }

    const db = await connectDB();

    const result = await db.run(
      `INSERT INTO faqs (question, answer)
       VALUES (?, ?)`,
      [question, answer]
    );

    res.status(201).json({
      message: "FAQ Added Successfully",
      faqId: result.lastID,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};



// GET ALL FAQS
exports.getFAQs = async (req, res) => {
  try {

    const db = await connectDB();

    const faqs = await db.all(
      `SELECT * FROM faqs ORDER BY id DESC`
    );

    res.status(200).json(faqs);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};




// DELETE FAQ
exports.deleteFAQ = async (req, res) => {
  try {

    const { id } = req.params;

    const db = await connectDB();

    await db.run(
      `DELETE FROM faqs WHERE id = ?`,
      [id]
    );

    res.status(200).json({
      message: "FAQ Deleted",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};




// UPDATE FAQ
exports.updateFAQ = async (req, res) => {
  try {

    const { id } = req.params;
    const { question, answer } = req.body;

    const db = await connectDB();

    await db.run(
      `
      UPDATE faqs
      SET question = ?, answer = ?
      WHERE id = ?
      `,
      [question, answer, id]
    );

    res.status(200).json({
      message: "FAQ Updated",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};