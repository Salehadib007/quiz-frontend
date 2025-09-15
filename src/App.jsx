import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "../contexts/AuthContext";
import { QuizProvider } from "../contexts/QuizContext";
import Navbar from "./components/shared/Navbar";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import AdminDashboard from "./components/admin/AdminDashboard";
import UserDashboard from "./components/user/UserDashboard";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import UserQuizList from "./components/user/UserQuizList"; // Updated import
import TakeQuiz from "./components/user/TakeQuiz";
import CreateQuestion from "./components/admin/CreateQuestion";
import QuestionList from "./components/admin/QuestionList";
import EditQuestion from "./components/admin/EditQuestion";
import AdminQuizList from "./components/admin/AdminQuizList"; // Updated import
import CreateQuiz from "./components/admin/CreateQuiz";
import QuizAnalytics from "./components/admin/QuizAnalytics";
import QuizResults from "./components/user/QuizResults";

function App() {
  return (
    <Router>
      <AuthProvider>
        <QuizProvider>
          <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute requiredRole="admin">
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/create-question"
                  element={
                    <ProtectedRoute requiredRole="admin">
                      <CreateQuestion />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/questions"
                  element={
                    <ProtectedRoute requiredRole="admin">
                      <QuestionList />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/edit-question/:id"
                  element={
                    <ProtectedRoute requiredRole="admin">
                      <EditQuestion />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/quizzes"
                  element={
                    <ProtectedRoute requiredRole="admin">
                      <AdminQuizList /> {/* Updated component */}
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/create-quiz"
                  element={
                    <ProtectedRoute requiredRole="admin">
                      <CreateQuiz />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <UserDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/quizzes"
                  element={
                    <ProtectedRoute>
                      <UserQuizList /> {/* Updated component */}
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/quiz/:id"
                  element={
                    <ProtectedRoute>
                      <TakeQuiz />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/analytics"
                  element={
                    <ProtectedRoute requiredRole="admin">
                      <QuizAnalytics />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/results"
                  element={
                    <ProtectedRoute>
                      <QuizResults />
                    </ProtectedRoute>
                  }
                />
                <Route path="/" element={<Login />} />
              </Routes>
            </div>
            <Toaster position="top-right" />
          </div>
        </QuizProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
