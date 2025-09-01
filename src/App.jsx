import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import AuthLayout from "./Pages/AuthPages/AuthLayout";
import Login from "./Pages/AuthPages/Login/Login";
import Register from "./Pages/AuthPages/Register/Register";
import MainLayout from "./Pages/MainPages/MainLayout";
import Home from "./Pages/MainPages/Home/Home";
import NotFound from "./Pages/NotFound/NotFound";
import ProtectedRoute from "./Components/ProtectedRoute";
import ToastProvider from "./Components/ToastProvider";

function App() {
  const route = createBrowserRouter([
    {
      path: "",
      element: <AuthLayout />,
      children: [
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
      ],
    },

    {
      path: "/",
      element: (
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      ),
      children: [{ index: true, element: <Home /> }],
    },

    { path: "", element: <Navigate to="/login" replace /> },

    { path: "*", element: <NotFound /> },
  ]);

  return (
    <>
      <RouterProvider router={route} />
      <ToastProvider />
    </>
  );
}

export default App;
