import { useEffect, useState } from "react";
import { useQuiz } from "../../../contexts/QuizContext";
import toast from "react-hot-toast";

const QuizAnalytics = () => {
  const { getQuizAttempts } = useQuiz();
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAttempt, setSelectedAttempt] = useState(null);

  useEffect(() => {
    loadAttempts();
  }, []);

  const loadAttempts = async () => {
    try {
      const data = await getQuizAttempts();
      setAttempts(data);
    } catch (error) {
      toast.error("Failed to load quiz attempts");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center">Loading analytics...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Quiz Analytics</h2>

      {attempts.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          No quiz attempts found yet.
        </div>
      ) : (
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quiz
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Correct
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Wrong
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {attempts.map((attempt) => (
                <tr key={attempt._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {attempt.user.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {attempt.quiz.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {attempt.score >= 0 ? "+" : ""}
                    {attempt.score.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {attempt.correctAnswers}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {attempt.wrongAnswers}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(attempt.completedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => setSelectedAttempt(attempt)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detailed View Modal */}
      {selectedAttempt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl max-h-screen overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">
              Quiz Attempt Details - {selectedAttempt.user.name}
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="font-semibold">
                  Quiz: {selectedAttempt.quiz.title}
                </p>
                <p>
                  Score: {attempt.score >= 0 ? "+" : ""}
                  {attempt.score.toFixed(2)}
                </p>
              </div>
              <div>
                <p>Correct: {selectedAttempt.correctAnswers}</p>
                <p>Wrong: {selectedAttempt.wrongAnswers}</p>
                <p>Unanswered: {selectedAttempt.unanswered}</p>
              </div>
            </div>

            <h4 className="font-semibold mb-3">Question-wise Performance:</h4>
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
                  <p className="font-medium mb-2">{answer.questionText}</p>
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
                        <span className="font-semibold">User's Answer:</span>{" "}
                        {answer.selectedOption !== undefined
                          ? answer.options[answer.selectedOption]
                          : "Not answered"}
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold">Correct Answer:</span>{" "}
                        {answer.options[answer.correctOption]}
                      </p>
                      <p className="text-sm">
                        <span className="font-semibold">Marks:</span>{" "}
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

export default QuizAnalytics;
