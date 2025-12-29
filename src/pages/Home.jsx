import { Link } from "react-router-dom";
import { getUser } from "../utils/auth";

const Home = () => {
  const user = getUser();

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Welcome{user?.name ? `, ${user.name}` : ""}!
        </h1>
        <p className="text-gray-600 mb-6">
          This is your private home page. Only authenticated users can access
          this area.
        </p>
        <div className="flex space-x-4">
          <Link
            to="/dashboard"
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-block"
          >
            Go to Dashboard
          </Link>
          <Link
            to="/profile"
            className="bg-secondary-600 hover:bg-secondary-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-block"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
