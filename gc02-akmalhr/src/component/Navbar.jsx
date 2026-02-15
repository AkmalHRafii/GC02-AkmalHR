import { NavLink, useNavigate } from "react-router"
import Toastify from 'toastify-js'

function NavBar() {
    const navigate = useNavigate()

    function handleLogout() {
        localStorage.clear()
        Toastify({
            text: `さよーなら～`,
            duration: 3000,
            newWindow: true,
            close: true,
            gravity: "top", // `top` or `bottom`
            position: "center", // `left`, `center` or `right`
            stopOnFocus: true, // Prevents dismissing of toast on hover
            style: {
                background: "linear-gradient(to right, #00b09b, #96c93d)",
            },
        }).showToast();
        navigate("/")
    }

    return (
        <>
            <h1>Branded Things</h1>
            {!localStorage.access_token ? (
                <nav className="flex p-2">
                <div>
                    <NavLink to="/">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Home</span>
                    </NavLink>
                    <NavLink to="/login">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Log in</span>
                    </NavLink>
                </div>
            </nav>
            ) : (
                <nav className="flex p-2">
                <div>
                    <NavLink to="/">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Home</span>
                    </NavLink>
                    {/* <NavLink to="/login">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Log in</span>
                    </NavLink> */}
                </div>
                <div>
                    <NavLink to="/product">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Product</span>
                    </NavLink>
                    <NavLink to="/category">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Category</span>
                    </NavLink>
                    <NavLink to="/product/add">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Add Product</span>
                    </NavLink>
                    <NavLink to="/user/add">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Add Staff</span>
                    </NavLink>
                    <a onClick={handleLogout}>
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Log Out</span>
                    </a>
                </div>
            </nav>
            )}
            {/* <nav className="flex p-2">
                <div>
                    <NavLink to="/">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Home</span>
                    </NavLink>
                    <NavLink to="/login">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Log in</span>
                    </NavLink>
                </div>
                <div>
                    <NavLink to="/product">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Product</span>
                    </NavLink>
                    <NavLink to="/category">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Category</span>
                    </NavLink>
                    <NavLink to="/product/add">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Add Product</span>
                    </NavLink>
                    <NavLink to="/user/add">
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Add Product</span>
                    </NavLink>
                    <a onClick={handleLogout}>
                        <span className="p-2 hover:bg-emerald-100 rounded-md">Log Out</span>
                    </a>
                </div>
            </nav> */}
        </>
    )
}

export default NavBar