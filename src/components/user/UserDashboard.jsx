import { Link } from "react-router-dom";

const UserDashboard = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">User Dashboard</h1>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Welcome to QuizApp!</h2>
        <p className="text-gray-600 mb-6">
          Test your knowledge with our quizzes. Answer correctly to earn points,
          but be careful - wrong answers will incur negative marking.
        </p>

        <div className="bg-blue-50 p-4 rounded-md mb-6">
          <h3 className="font-semibold text-blue-800 mb-2">Scoring System:</h3>
          <ul className="list-disc list-inside text-blue-700">
            <li>
              Correct answer: <span className="font-semibold">+1 point</span>
            </li>
            <li>
              Wrong answer: <span className="font-semibold">0 points</span>
            </li>
            <li>
              Additional negative marking:{" "}
              <span className="font-semibold">-0.25 points</span>
            </li>
            <li>
              Unanswered: <span className="font-semibold">0 points</span>
            </li>
          </ul>
          <p className="text-blue-700 mt-2">
            <span className="font-semibold">Note:</span> Your total score can be
            negative if you get many wrong answers!
          </p>
        </div>

        <div className="flex space-x-4">
          <Link
            to="/quizzes"
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
          >
            Take a Quiz
          </Link>
          <Link
            to="/results"
            className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
          >
            View Your Results
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
