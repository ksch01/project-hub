import ReactDOM from "react-dom/client"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"

import "./styles/index.css"

import Landing from "./pages/Landing.tsx"
import Login from "./pages/Login.tsx"
import Dashboard from "./pages/Dashboard.tsx"
import Projects from "./pages/Projects.tsx"
import Profile from "./pages/Profile.tsx"
import Tasks from "./pages/Tasks.tsx"
import Team from "./pages/Team.tsx"
import ProtectedRoute from "./components/ProtectedRoute.tsx"
import { AuthProvider } from "./context/AuthContext.tsx"
import RootLayout from "./components/RootLayout.tsx"

const router = createBrowserRouter([
    {
        element: <RootLayout/>,
        children: [
            {
                path: "/",
                element: <Landing/>,
            },
            {
                path: "/login",
                element: <Login/>
            },
            {
                element: <ProtectedRoute/>,
                children: [
                    {
                        path: "/app",
                        element: <Dashboard/>,
                    },
                    {
                        path: "/app/projects",
                        element: <Projects/>
                    },
                    {
                        path: "/app/tasks",
                        element: <Tasks/>
                    },
                    {
                        path: "/app/team",
                        element: <Team/>
                    },
                    {
                        path: "/app/profile",
                        element: <Profile/>
                    }
                ]
            }
        ]
    }
]);

const root = document.getElementById("root")!

ReactDOM.createRoot(root).render(
    <AuthProvider>
        <RouterProvider router={router} />
    </AuthProvider>
)