import { Outlet } from "react-router"
import ScrollToHash from "./ScrollToHash.tsx"

function RootLayout () {
    return (
        <>
            <ScrollToHash />
            <Outlet />
        </>
    )
}

export default RootLayout