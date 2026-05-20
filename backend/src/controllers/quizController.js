const Quiz = require("../models/Quiz");

exports.createQuiz = async (req, res) => {
  try {
    const { title, description, questions } = req.body;
    const quiz = await Quiz.create({
      title,
      description,
      questions,
      createdBy: req.user._id,
    });
    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate(
      "createdBy",
      "name email",
    );
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body;
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

    let score = 0;
    const results = quiz.questions.map((q, index) => {
      const selected = answers[index];
      const correct = selected === q.correctAnswer;
      if (correct) score++;
      return {
        question: q.question,
        selectedAnswer: selected || "",
        correctAnswer: q.correctAnswer,
        isCorrect: correct,
      };
    });

    res.json({
      score,
      total: quiz.questions.length,
      results,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
