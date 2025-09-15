import { useEffect, useState } from "react";
import { useQuiz } from "../../../contexts/QuizContext";
import toast from "react-hot-toast";

const QuizResults = () => {
  const { getUserQuizAttempts, getQuizAttemptDetails } = useQuiz();
  const [attempts, setAttempts] = useState([]);
  const [selectedAttempt, setSelectedAttempt] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAttempts();
  }, []);

  const loadAttempts = async () => {
    try {
      const data = await getUserQuizAttempts();
      setAttempts(data);
    } catch (error) {
      toast.error("Failed to load your quiz results");
    } finally {
      setLoading(false);
    }
  };

  const viewAttemptDetails = async (attemptId) => {
    try {
      const data = await getQuizAttemptDetails(attemptId);
      setSelectedAttempt(data);
    } catch (error) {
      toast.error("Failed to load attempt details");
    }
  };

  if (loading) {
    return <div className="text-center">Loading your results...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Quiz Results</h2>

      {attempts.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          You haven't attempted any quizzes yet.
        </div>
      ) : (
        <div className="space-y-4">
          {attempts.map((attempt) => (
            <div
              key={attempt._id}
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold">
                    {attempt.quiz.title}
                  </h3>
                  <p className="text-gray-600">{attempt.quiz.description}</p>
                  <p className="text-sm text-gray-500">
                    Attempted on:{" "}
                    {new Date(attempt.completedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-2xl font-bold ${
                      attempt.score >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {attempt.score >= 0 ? "+" : ""}
                    {attempt.score.toFixed(2)} points
                  </p>
                  <p className="text-sm text-gray-600">
                    {attempt.correctAnswers} correct, {attempt.wrongAnswers}{" "}
                    wrong
                  </p>
                </div>
              </div>

              <button
                onClick={() => viewAttemptDetails(attempt._id)}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                View Detailed Results
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Detailed View Modal */}
      {selectedAttempt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl max-h-screen overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">
              Your Results: {selectedAttempt.quiz.title}
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-md">
              <div>
                <p className="font-semibold">
                  Final Score: {selectedAttempt.score.toFixed(2)}
                </p>
                <p>Correct Answers: {selectedAttempt.correctAnswers}</p>
                <p>Wrong Answers: {selectedAttempt.wrongAnswers}</p>
              </div>
              <div>
                <p>Unanswered: {selectedAttempt.unanswered}</p>
                <p>
                  Date:{" "}
                  {new Date(selectedAttempt.completedAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <h4 className="font-semibold mb-3">Question-wise Results:</h4>
            <div className="space-y-4">
              {selectedAttempt.answers.map((answer, index) => (
                <div
                  key={index}
                  className={`p-4 border rounded-md ${
                    answer.isCorrect
                      ? "bg-green-50 border-green-200"
                      : "bg-red-50 border-red-200"
                  }`}
                >
                  <p className="font-medium mb-2">
                    Q{index + 1}: {answer.questionText}
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-semibold">Options:</p>
                      <ul className="text-sm">
                        {answer.options.map((option, optIndex) => (
                          <li
                            key={optIndex}
                            className={`${
                              optIndex === answer.correctOption
                                ? "text-green-600 font-semibold"
                                : optIndex === answer.selectedOption &&
                                  !answer.isCorrect
                                ? "text-red-600 font-semibold"
                                : ""
                            }`}
                          >
                            {option}{" "}
                            {optIndex === answer.correctOption ? "✓" : ""}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-sm">
                        <span className="font-semibold">Your Answer:</span>{" "}
                        {answer.selectedOption !== undefined
                          ? answer.options[answer.selectedOption]
                          : "Not answered"}
                        {answer.isCorrect ? " ✓" : " ✗"}
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold">Correct Answer:</span>{" "}
                        {answer.options[answer.correctOption]}
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold">Marks Obtained:</span>{" "}
                        {answer.marksObtained.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedAttempt(null)}
              className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizResults;
