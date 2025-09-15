import api from "./api"; // Make sure to import api

export const quizAPI = {
  getQuizzes: () => {
    return api.get("/quizzes").then((res) => res.data);
  },
  getAdminQuizzes: () => {
    return api.get("/admin/quizzes").then((res) => res.data);
  },
  getQuestions: () => {
    return api.get("/questions").then((res) => res.data);
  },
  createQuestion: (questionData) => {
    return api
      .post("/questions", questionData)
      .then((res) => res.data)
      .catch((error) => {
        console.error("Create question error:", error.response?.data);

        // Format error message for better UX
        if (error.response?.data?.errors) {
          const validationErrors = error.response.data.errors;
          const errorMessage = validationErrors
            .map((err) => err.msg)
            .join(", ");
          throw new Error(errorMessage);
        } else if (error.response?.data?.message) {
          throw new Error(error.response.data.message);
        } else {
          throw new Error("Failed to create question. Please try again.");
        }
      });
  },
  updateQuestion: (id, questionData) => {
    return api.put(`/questions/${id}`, questionData).then((res) => res.data);
  },
  deleteQuestion: (id) => {
    return api.delete(`/questions/${id}`).then((res) => res.data);
  },
  createQuiz: (quizData) => {
    return api.post("/quizzes", quizData).then((res) => res.data);
  },
  publishQuiz: (id) => {
    return api.put(`/quizzes/${id}/publish`).then((res) => res.data);
  },
  unpublishQuiz: (id) => {
    return api.put(`/quizzes/${id}/unpublish`).then((res) => res.data);
  },
  deleteQuiz: (id) => {
    return api.delete(`/quizzes/${id}`).then((res) => res.data);
  },
  submitQuiz: (quizId, answers) => {
    return api
      .post(`/quizzes/${quizId}/submit`, { answers })
      .then((res) => res.data);
  },
  getQuizAttempts: () => {
    return api.get("/quiz-attempts").then((res) => res.data);
  },
  getUserQuizAttempts: () => {
    return api.get("/user/quiz-attempts").then((res) => res.data);
  },
  getQuizAttemptDetails: (attemptId) => {
    return api.get(`/quiz-attempts/${attemptId}`).then((res) => res.data);
  },
};
