import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQuiz } from "../../../contexts/QuizContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const CreateQuiz = () => {
  const { questions, fetchQuestions, createQuiz } = useQuiz();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      await fetchQuestions();
    } catch (error) {
      toast.error("Failed to load questions");
    }
  };

  const toggleQuestionSelection = (questionId) => {
    setSelectedQuestions((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const onSubmit = async (data) => {
    if (selectedQuestions.length === 0) {
      toast.error("Please select at least one question");
      return;
    }

    setLoading(true);
    try {
      await createQuiz({
        title: data.title,
        description: data.description,
        questions: selectedQuestions,
      });
      toast.success("Quiz created successfully!");
      navigate("/admin/quizzes");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create quiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Create Quiz</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            {...register("title", { required: "Title is required" })}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.title && (
            <p className="text-red-500 text-sm">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            {...register("description")}
            rows={3}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Select Questions ({selectedQuestions.length} selected)
          </label>

          {questions.length === 0 ? (
            <div className="text-center text-gray-500 py-4">
              No questions available. Please create questions first.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 max-h-96 overflow-y-auto">
              {questions.map((question) => (
                <div
                  key={question._id}
                  className={`p-4 border rounded-md cursor-pointer transition-colors ${
                    selectedQuestions.includes(question._id)
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-300 hover:border-blue-300"
                  }`}
                  onClick={() => toggleQuestionSelection(question._id)}
                >
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      checked={selectedQuestions.includes(question._id)}
                      onChange={() => toggleQuestionSelection(question._id)}
                      className="mt-1 mr-3"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{question.question}</p>
                      <p className="text-sm text-gray-600 mt-2">
                        Options: {question.options.join(", ")}
                      </p>
                      <p className="text-sm text-gray-600">
                        Correct: {question.options[question.correctOption]}
                      </p>
                      <p className="text-sm text-gray-600">
                        Marks: {question.marks}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading || selectedQuestions.length === 0}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Quiz"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/quizzes")}
            className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateQuiz;
