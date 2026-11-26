import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../config/axios";
import { UserContext } from "../context/userContext";
import { getErrorMessage, showError, showSuccess } from "../utils/toast";
import { resetSessionInvalidation } from "../utils/session";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  function submitHandler(e) {
    e.preventDefault();
    setError("");

    axios
      .post("/users/login", {
        email,
        password,
      })
      .then((res) => {
        resetSessionInvalidation();
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setUser(res.data.user);
        showSuccess("Logged in successfully");
        navigate("/home");
      })
      .catch((err) => {
        const message = getErrorMessage(
          err,
          "Invalid credentials. Please try again.",
        );
        setError(message);
        showError(message);
      });
  }

  return (
    <div className="min-h-screen text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="surface-panel rounded-3xl p-5 sm:rounded-[2rem] sm:p-10 lg:p-12">
          <div className="mb-10 text-center">
            <p className="eyebrow">
              Seon AI Rooms
            </p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Secure Chats. Shared Rooms. AI Assistance.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Log in and join your collaboration room, or create a new workspace
              with instant AI support.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="surface-card rounded-3xl p-5 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                Login to your workspace
              </h2>
              <form onSubmit={submitHandler} className="mt-8 space-y-6">
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    type="email"
                    id="email"
                    className="form-field"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-300"
                  >
                    Password
                  </label>
                  <input
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    type="password"
                    id="password"
                    className="form-field"
                    placeholder="Enter your password"
                  />
                </div>
                {error && <p className="text-sm text-rose-400">{error}</p>}
                <button
                  type="submit"
                  className="button-primary w-full text-sm uppercase tracking-[0.16em]"
                >
                  Sign in
                </button>
              </form>
            </div>

            <div className="surface-card rounded-3xl p-5 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                Need an account?
              </h2>
              <p className="mt-4 text-slate-400">
                Create your Seon account, then create rooms, invite
                collaborators, and chat with AI in real time.
              </p>
              <Link
                to="/register"
                className="button-secondary mt-8"
              >
                Create account
              </Link>
              <div className="mt-10 space-y-3 rounded-2xl border border-cyan-300/10 bg-cyan-300/[0.04] p-5 text-sm text-slate-400">
                <p className="font-medium text-slate-200">Tip for AI chat</p>
                <p>
                  Add <span className="text-cyan-300">@ai</span> to any message
                  and the assistant will answer directly in the room.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
