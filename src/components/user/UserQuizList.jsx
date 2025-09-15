import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useQuiz } from "../../../contexts/QuizContext";
import toast from "react-hot-toast";

const UserQuizList = () => {
  const { quizzes, fetchQuizzes } = useQuiz();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuizzes();
  }, []);

  const loadQuizzes = async () => {
    try {
      await fetchQuizzes();
    } catch (error) {
      toast.error("Failed to load quizzes");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center">Loading quizzes...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Available Quizzes</h2>

      {quizzes.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          No quizzes available at the moment. Please check back later.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quizzes.map((quiz) => (
            <div key={quiz._id} className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">{quiz.title}</h3>
              <p className="text-gray-600 mb-4">{quiz.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  {quiz.questions.length} questions
                </span>
                <Link
                  to={`/quiz/${quiz._id}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Take Quiz
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserQuizList;
