import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { api } from "../../components/api/client";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      
      localStorage.setItem("recipe_token", response.token);

      const from = location.state?.from?.pathname || "/";

      navigate(from, { replace: true });
    } catch (error) {
      console.error(error);
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border p-6 text-2xl"
      >
        <h1 className="my-4 text-center text-4xl font-bold">Login</h1>

        {error && (
          <p className="mb-4 rounded bg-red-100 p-2 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="mb-4 flex flex-col">
          <label htmlFor="email" className="mb-1 text-base">
            Email
          </label>

          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                email: e.target.value,
              }))
            }
            name="email"
            required
            className="rounded border px-3 py-2 text-base outline-none focus:border-blue-500"
          />
        </div>

        <div className="mb-2 flex flex-col">
          <label htmlFor="password" className="mb-1 text-base">
            Password
          </label>

          <input
            id="password"
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                password: e.target.value,
              }))
            }
            name="password"
            required
            className="rounded border px-3 py-2 text-base outline-none focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full cursor-pointer rounded bg-amber-800 p-2 text-base text-white hover:bg-amber-900 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="my-4 text-center text-base">
          Create an account?{" "}
          <Link to="/register" className="text-blue-700 underline">
            Register
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
