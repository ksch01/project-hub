import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./styles/index.css"

import Landing from './pages/Landing.tsx'

const router = createBrowserRouter([
    {
        path: "/",
        element: <Landing />,
    },
]);

const root = document.getElementById("root")!;

ReactDOM.createRoot(root).render(
    <RouterProvider router={router} />,
);