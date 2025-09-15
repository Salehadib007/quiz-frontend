import { createContext, useContext, useState } from "react";
import { quizAPI } from "../services/quiz";

const QuizContext = createContext();

export const useQuiz = () => {
  return useContext(QuizContext);
};

export const QuizProvider = ({ children }) => {
  const [quizzes, setQuizzes] = useState([]);
  const [adminQuizzes, setAdminQuizzes] = useState([]); // Separate state for admin quizzes
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchQuizzes = async () => {
    setLoading(true);
    try {
      const data = await quizAPI.getQuizzes();
      setQuizzes(data);
    } catch (error) {
      console.error("Error fetching quizzes:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminQuizzes = async () => {
    setLoading(true);
    try {
      const data = await quizAPI.getAdminQuizzes();
      setAdminQuizzes(data);
    } catch (error) {
      console.error("Error fetching admin quizzes:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const data = await quizAPI.getQuestions();
      setQuestions(data);
    } catch (error) {
      console.error("Error fetching questions:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const createQuestion = async (questionData) => {
    try {
      const data = await quizAPI.createQuestion(questionData);
      setQuestions((prev) => [...prev, data]);
      return data;
    } catch (error) {
      console.error("Error creating question:", error);
      throw error;
    }
  };

  const updateQuestion = async (id, questionData) => {
    try {
      const data = await quizAPI.updateQuestion(id, questionData);
      setQuestions((prev) => prev.map((q) => (q._id === id ? data : q)));
      return data;
    } catch (error) {
      console.error("Error updating question:", error);
      throw error;
    }
  };

  const deleteQuestion = async (id) => {
    try {
      await quizAPI.deleteQuestion(id);
      setQuestions((prev) => prev.filter((q) => q._id !== id));
    } catch (error) {
      console.error("Error deleting question:", error);
      throw error;
    }
  };

  const createQuiz = async (quizData) => {
    try {
      const data = await quizAPI.createQuiz(quizData);
      setAdminQuizzes((prev) => [...prev, data]);
      return data;
    } catch (error) {
      console.error("Error creating quiz:", error);
      throw error;
    }
  };

  const publishQuiz = async (id) => {
    try {
      const data = await quizAPI.publishQuiz(id);
      setAdminQuizzes((prev) =>
        prev.map((q) => (q._id === id ? data.quiz : q))
      );
      return data;
    } catch (error) {
      console.error("Error publishing quiz:", error);
      throw error;
    }
  };

  const unpublishQuiz = async (id) => {
    try {
      const data = await quizAPI.unpublishQuiz(id);
      setAdminQuizzes((prev) =>
        prev.map((q) => (q._id === id ? data.quiz : q))
      );
      return data;
    } catch (error) {
      console.error("Error unpublishing quiz:", error);
      throw error;
    }
  };

  const deleteQuiz = async (id) => {
    try {
      await quizAPI.deleteQuiz(id);
      setAdminQuizzes((prev) => prev.filter((q) => q._id !== id));
    } catch (error) {
      console.error("Error deleting quiz:", error);
      throw error;
    }
  };

  const submitQuiz = async (quizId, answers) => {
    try {
      const result = await quizAPI.submitQuiz(quizId, answers);
      return result;
    } catch (error) {
      console.error("Error submitting quiz:", error);
      throw error;
    }
  };

  const getQuizAttempts = async () => {
    try {
      const data = await quizAPI.getQuizAttempts();
      return data;
    } catch (error) {
      throw error;
    }
  };

  const getUserQuizAttempts = async () => {
    try {
      const data = await quizAPI.getUserQuizAttempts();
      return data;
    } catch (error) {
      throw error;
    }
  };

  const getQuizAttemptDetails = async (attemptId) => {
    try {
      const data = await quizAPI.getQuizAttemptDetails(attemptId);
      return data;
    } catch (error) {
      throw error;
    }
  };

  const value = {
    quizzes,
    adminQuizzes, // Add this to the context value
    questions,
    loading,
    fetchQuizzes,
    fetchAdminQuizzes,
    fetchQuestions,
    createQuestion,
    updateQuestion,
    deleteQuestion,
    createQuiz,
    publishQuiz,
    unpublishQuiz,
    deleteQuiz,
    submitQuiz,
    getQuizAttempts,
    getUserQuizAttempts,
    getQuizAttemptDetails,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};
