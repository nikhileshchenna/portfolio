import React from "react";
import "./App.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/Skills";
import Projects from "./components/Projects";
import ThankYou from "./components/ThankYou";
import Error from "./components/Error";
import Navbar from "./components/Navbar";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/Projects",
      element: <Projects />,
    },
    {
      path: "/Skills",
      element: <About />,
    },
    {
      path: "/ThankYou",
      element: <ThankYou />,
     
    },
    {
      path: "*",
      element: <Error />,
    },
  ]);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
