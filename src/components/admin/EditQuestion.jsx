import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQuiz } from "../../../contexts/QuizContext";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

const EditQuestion = () => {
  const { questions, updateQuestion } = useQuiz();
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctOption, setCorrectOption] = useState(0);
  const [loading, setLoading] = useState(false);
  const [question, setQuestion] = useState(null);

  useEffect(() => {
    const foundQuestion = questions.find((q) => q._id === id);
    if (foundQuestion) {
      setQuestion(foundQuestion);
      setValue("question", foundQuestion.question);
      setValue("marks", foundQuestion.marks);
      setOptions(foundQuestion.options);
      setCorrectOption(foundQuestion.correctOption);
    }
  }, [id, questions, setValue]);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const onSubmit = async (data) => {
    if (options.some((opt) => !opt.trim())) {
      toast.error("All options are required");
      return;
    }

    setLoading(true);
    try {
      await updateQuestion(id, {
        question: data.question,
        options,
        correctOption,
        marks: parseInt(data.marks),
      });
      toast.success("Question updated successfully!");
      navigate("/admin/questions");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update question");
    } finally {
      setLoading(false);
    }
  };

  if (!question) {
    return <div className="text-center">Loading question...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Edit Question</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Question
          </label>
          <textarea
            {...register("question", { required: "Question is required" })}
            rows={3}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.question && (
            <p className="text-red-500 text-sm">{errors.question.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Options
          </label>
          {options.map((option, index) => (
            <div key={index} className="flex items-center mb-2">
              <input
                type="radio"
                name="correctOption"
                checked={correctOption === index}
                onChange={() => setCorrectOption(index)}
                className="mr-2"
              />
              <input
                type="text"
                value={option}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                placeholder={`Option ${index + 1}`}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Marks
          </label>
          <input
            type="number"
            {...register("marks", {
              required: "Marks are required",
              min: { value: 1, message: "Marks must be at least 1" },
            })}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.marks && (
            <p className="text-red-500 text-sm">{errors.marks.message}</p>
          )}
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Question"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/admin/questions")}
            className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditQuestion;
