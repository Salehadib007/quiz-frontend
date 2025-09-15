import { Link } from "react-router-dom";

const AdminDashboard = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/admin/create-question"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold mb-2">Create Question</h2>
          <p className="text-gray-600">Create a new multiple choice question</p>
        </Link>

        <Link
          to="/admin/questions"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold mb-2">Manage Questions</h2>
          <p className="text-gray-600">
            View, edit, or delete existing questions
          </p>
        </Link>

        <Link
          to="/admin/quizzes"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold mb-2">Manage Quizzes</h2>
          <p className="text-gray-600">Create, publish, and manage quizzes</p>
        </Link>
        <Link
          to="/admin/analytics"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <h2 className="text-xl font-semibold mb-2">Quiz Analytics</h2>
          <p className="text-gray-600">View user performance and results</p>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
