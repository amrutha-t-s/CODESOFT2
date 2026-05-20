const router = require("express").Router();
const {
  createQuiz,
  getQuizzes,
  getQuizById,
  submitQuiz,
} = require("../controllers/quizController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", getQuizzes);
router.get("/:id", getQuizById);
router.post("/", protect, createQuiz);
router.post("/:id/submit", protect, submitQuiz);

module.exports = router;
