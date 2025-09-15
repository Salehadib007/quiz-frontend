import { useState } from "react";
import { useForm } from "react-hook-form";
import { useQuiz } from "../../../contexts/QuizContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const CreateQuestion = () => {
  const { createQuestion } = useQuiz();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [options, setOptions] = useState(["", ""]);
  const [correctOption, setCorrectOption] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    if (options.length < 6) {
      setOptions([...options, ""]);
    } else {
      toast.error("Maximum 6 options allowed");
    }
  };

  const removeOption = (index) => {
    if (options.length <= 2) {
      toast.error("A question must have at least 2 options");
      return;
    }

    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);

    // Adjust correct option if needed
    if (correctOption === index) {
      setCorrectOption(0);
    } else if (correctOption > index) {
      setCorrectOption(correctOption - 1);
    }
  };

  const onSubmit = async (data) => {
    // Validate options
    const validOptions = options.filter((opt) => opt.trim() !== "");

    if (validOptions.length < 2) {
      toast.error("At least 2 non-empty options are required");
      return;
    }

    if (correctOption >= validOptions.length) {
      toast.error("Please select a valid correct option");
      return;
    }

    setLoading(true);
    try {
      await createQuestion({
        question: data.question.trim(),
        options: validOptions,
        correctOption: correctOption,
        marks: parseInt(data.marks) || 1,
      });
      toast.success("Question created successfully!");
      navigate("/admin/questions");
    } catch (error) {
      console.error("Error creating question:", error);

      // Extract error message from response
      let errorMessage = "Failed to create question. Please check your input.";

      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.errors) {
        // Handle validation errors from express-validator
        const validationErrors = error.response.data.errors;
        errorMessage = validationErrors.map((err) => err.msg).join(", ");
      } else if (error.message) {
        errorMessage = error.message;
      }

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Create Question</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Question Text *
          </label>
          <textarea
            {...register("question", {
              required: "Question is required",
              minLength: {
                value: 5,
                message: "Question must be at least 5 characters long",
              },
            })}
            rows={3}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter your question here..."
          />
          {errors.question && (
            <p className="text-red-500 text-sm mt-1">
              {errors.question.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Options * (Select the correct answer)
          </label>
          <div className="space-y-2">
            {options.map((option, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="correctOption"
                  checked={correctOption === index}
                  onChange={() => setCorrectOption(index)}
                  className="h-4 w-4 text-blue-600"
                  disabled={option.trim() === ""}
                />
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOption(index)}
                    className="px-2 py-1 bg-red-100 text-red-600 rounded-md hover:bg-red-200 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addOption}
              className="mt-2 px-3 py-1 bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200 text-sm"
              disabled={options.length >= 6}
            >
              + Add Option
            </button>
          </div>

          <div className="mt-2 text-sm text-gray-500">
            Selected correct answer: {options[correctOption] || "None"}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Marks *
          </label>
          <input
            type="number"
            {...register("marks", {
              required: "Marks are required",
              min: {
                value: 1,
                message: "Marks must be at least 1",
              },
              valueAsNumber: true,
            })}
            defaultValue={1}
            min="1"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.marks && (
            <p className="text-red-500 text-sm mt-1">{errors.marks.message}</p>
          )}
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Question"}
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

export default CreateQuestion;
