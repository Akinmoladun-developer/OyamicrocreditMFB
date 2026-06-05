import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-oya-gray flex items-center justify-center p-8">
      <div className="text-center">
        <p className="text-8xl font-bold text-oya-green opacity-20 mb-4">404</p>
        <h1 className="text-2xl font-bold text-oya-dark mb-2">Page not found</h1>
        <p className="text-oya-muted text-sm mb-8">
          The page you are looking for does not exist.
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-oya-green hover:bg-green-800 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}