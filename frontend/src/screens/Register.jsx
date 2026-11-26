import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/userContext";
import axios from "../config/axios";
import { getErrorMessage, showError, showSuccess } from "../utils/toast";
import { resetSessionInvalidation } from "../utils/session";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  function submitHandler(e) {
    e.preventDefault();
    setError("");

    axios
      .post("/users/register", {
        name,
        email,
        password,
      })
      .then((res) => {
        resetSessionInvalidation();
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setUser(res.data.user);
        showSuccess("Account created successfully");
        navigate("/home");
      })
      .catch((err) => {
        const message = getErrorMessage(
          err,
          "Unable to register. Please try again.",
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
              Join Seon
            </p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Build rooms, collaborate, and chat with AI.
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Create your account to access shared rooms, invite teammates, and
              use @ai for instant responses.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="surface-card rounded-3xl p-5 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                Create your workspace
              </h2>
              <form onSubmit={submitHandler} className="mt-8 space-y-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    type="text"
                    id="name"
                    className="form-field"
                    placeholder="Your full name"
                  />
                </div>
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
                    placeholder="Create a password"
                  />
                </div>
                {error && <p className="text-sm text-rose-400">{error}</p>}
                <button
                  type="submit"
                  className="button-primary w-full text-sm uppercase tracking-[0.16em]"
                >
                  Create account
                </button>
              </form>
            </div>

            <div className="surface-card rounded-3xl p-5 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                Already a member?
              </h2>
              <p className="mt-4 text-slate-400">
                Log in to access your rooms, invite teammates, and start
                chatting with AI.
              </p>
              <Link
                to="/login"
                className="button-secondary mt-8"
              >
                Login
              </Link>
              <div className="mt-10 space-y-3 rounded-2xl border border-cyan-300/10 bg-cyan-300/[0.04] p-5 text-sm text-slate-400">
                <p className="font-medium text-slate-200">AI chat tip</p>
                <p>
                  Add <span className="text-cyan-300">@ai</span> to any message
                  to speak with the room assistant.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
