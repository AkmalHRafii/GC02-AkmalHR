import { NavLink, useNavigate } from "react-router"


function NavBar() {
    const navigate = useNavigate()

    function handleLogout() {
        localStorage.clear()
        navigate("/")
    }

    return (
        <>
            <h1>Branded Things</h1>
            <nav className="flex p-2">
                <div>
                    <NavLink to="/">
                        <span className="p-2">Home</span>
                    </NavLink>
                    <NavLink to="/product">
                        <span className="p-2">Product</span>
                    </NavLink>
                    <NavLink to="/category">
                        <span className="p-2">Category</span>
                    </NavLink>
                    <NavLink to="/product/add">
                        <span className="p-2">Add Product</span>
                    </NavLink>
                    <NavLink to="/login">
                        <span className="p-2">Log in</span>
                    </NavLink>
                </div>
                <div>
                    <a onClick={handleLogout}>
                        <span className="p-2">Log Out</span>
                    </a>
                </div>
            </nav>
        </>
    )
}

export default NavBar