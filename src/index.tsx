import {createBrowserRouter, RouterProvider} from "react-router-dom";

import Register from './Register'
import Login from "./Login.tsx";
import Home from "./Home.tsx";

const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <Login />,
        },
        {
            path: '/login',
            element: <Login />,
        },
        {
            path: '/register',
            element: <Register />,
        },
        {
            path: '/Home',
            element: <Home />,
        }
    ]
)

export default router

