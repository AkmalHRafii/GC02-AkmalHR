import { Outlet } from "react-router";
import NavBar from "./Navbar";


function BaseLayout() {
    return (
        <>
            <div className="p-5">
                <NavBar />
                <Outlet />
            </div>
        </>
    )
}

export default BaseLayout