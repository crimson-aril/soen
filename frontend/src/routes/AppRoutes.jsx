import { lazy, Suspense, useContext } from "react";
import { Route, BrowserRouter, Routes, Navigate } from "react-router-dom";
import UserAuth from "../auth/UserAuth";
import { UserContext } from "../context/userContext";

const Login = lazy(() => import("../screens/Login"));
const Register = lazy(() => import("../screens/Register"));
const Home = lazy(() => import("../screens/Home"));
const Group = lazy(() => import("../screens/Group"));
const Dashboard = lazy(() => import("../screens/Dashboard"));
const Profile = lazy(() => import("../screens/Profile"));

const AppRoutes = () => {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Loading...
      </div>
    );
  }

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
            Loading...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={user ? <Navigate to="/home" /> : <Login />} />
          <Route path="/login" element={user ? <Navigate to="/home" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/home" /> : <Register />} />
          <Route
            path="/home"
            element={
              <UserAuth>
                <Home />
              </UserAuth>
            }
          />
          <Route
            path="/dashboard"
            element={
              <UserAuth>
                <Dashboard />
              </UserAuth>
            }
          />
          <Route
            path="/profile"
            element={
              <UserAuth>
                <Profile />
              </UserAuth>
            }
          />
          <Route
            path="/group/:groupId"
            element={
              <UserAuth>
                <Group />
              </UserAuth>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;
