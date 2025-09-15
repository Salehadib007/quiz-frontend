import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuiz } from "../../../contexts/QuizContext";
import toast from "react-hot-toast";

const TakeQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { quizzes, submitQuiz } = useQuiz();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);

  // ScoringInfo component
  const ScoringInfo = () => (
    <div className="bg-blue-50 p-3 rounded-md mb-4">
      <h4 className="font-semibold text-blue-800 text-sm">Scoring System:</h4>
      <ul className="text-blue-700 text-xs">
        <li>✓ Correct: +1 point</li>
        <li>✗ Wrong: 0 points + -0.25 negative marking</li>
        <li>○ Unanswered: 0 points</li>
        <li>⚠️ Total score can be negative!</li>
      </ul>
    </div>
  );

  useEffect(() => {
    const foundQuiz = quizzes.find((q) => q._id === id);
    if (foundQuiz) {
      setQuiz(foundQuiz);
    }
  }, [id, quizzes]);

  const handleAnswerSelect = (questionIndex, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex,
    }));
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== quiz.questions.length) {
      if (
        !window.confirm(
          "You have not answered all questions. Are you sure you want to submit?"
        )
      ) {
        return;
      }
    }

    setLoading(true);
    try {
      const result = await submitQuiz(id, answers);
      setResult(result);
      setSubmitted(true);

      // Show appropriate message based on score
      if (result.score >= 0) {
        toast.success(
          `Quiz submitted! Your score: +${result.score.toFixed(2)}`
        );
      } else {
        toast.success(`Quiz submitted! Your score: ${result.score.toFixed(2)}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to submit quiz");
    } finally {
      setLoading(false);
    }
  };

  const calculateScore = () => {
    if (!result) return 0;
    return result.score;
  };

  if (!quiz) {
    return <div className="text-center">Loading quiz...</div>;
  }

  if (submitted && result) {
    return (
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Quiz Results</h2>

        <div className="bg-green-50 p-6 rounded-md mb-6">
          <h3 className="text-xl font-semibold text-green-800 text-center mb-4">
            Your Score: {result.score >= 0 ? "+" : ""}
            {result.score.toFixed(2)} points
          </h3>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white p-3 rounded-md">
              <p className="text-sm text-gray-600">Total Questions</p>
              <p className="text-lg font-semibold">{quiz.questions.length}</p>
            </div>
            <div className="bg-white p-3 rounded-md">
              <p className="text-sm text-gray-600">Correct Answers</p>
              <p className="text-lg font-semibold text-green-600">
                {result.correctAnswers}
              </p>
            </div>
            <div className="bg-white p-3 rounded-md">
              <p className="text-sm text-gray-600">Wrong Answers</p>
              <p className="text-lg font-semibold text-red-600">
                {result.wrongAnswers}
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => navigate("/quizzes")}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 mr-4"
          >
            Back to Quizzes
          </button>
          <button
            onClick={() => navigate("/results")}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
          >
            View Detailed Results
          </button>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">{quiz.title}</h2>
      <ScoringInfo />

      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-500">
            Question {currentQuestion + 1} of {quiz.questions.length}
          </span>
          <span className="text-sm font-semibold">Marks: {question.marks}</span>
        </div>

        <h3 className="text-lg font-semibold mb-4">{question.question}</h3>

        <div className="space-y-3">
          {question.options.map((option, index) => (
            <div key={index} className="flex items-center">
              <input
                type="radio"
                id={`option-${index}`}
                name="answer"
                checked={answers[currentQuestion] === index}
                onChange={() => handleAnswerSelect(currentQuestion, index)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <label
                htmlFor={`option-${index}`}
                className="ml-3 block text-gray-700"
              >
                {option}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
          disabled={currentQuestion === 0}
          className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 disabled:opacity-50"
        >
          Previous
        </button>

        {currentQuestion < quiz.questions.length - 1 ? (
          <button
            onClick={() => setCurrentQuestion((prev) => prev + 1)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Quiz"}
          </button>
        )}
      </div>

      <div className="mt-6">
        <h4 className="font-semibold mb-2">Progress:</h4>
        <div className="flex flex-wrap gap-2">
          {quiz.questions.map((_, index) => (
            <div
              key={index}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                answers[index] !== undefined
                  ? "bg-green-500 text-white"
                  : "bg-gray-200 text-gray-700"
              } ${currentQuestion === index ? "ring-2 ring-blue-500" : ""}`}
              onClick={() => setCurrentQuestion(index)}
            >
              {index + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TakeQuiz;
