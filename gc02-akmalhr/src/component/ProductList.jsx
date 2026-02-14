import axios from "axios"
import NavBar from "./Navbar"

function Product() {
    return (
        <>
            <NavBar />
            <div className="h-screen bg-gray-700">
                <h2 className="text-center text-7xl">Product List</h2>
                <div className="w-screen flex justify-center">
                    <table className="border-2 w-1/2 bg-gray-400">
                        <tr className="border-2 gap-2">
                            <th className="border-2">No</th>
                            <th className="border-2">Item Name</th>
                            <th className="border-2">Description</th>
                            <th className="border-2">Stock</th>
                            <th className="border-2">Price</th>
                            <th className="border-2">Image URL</th>
                            <th className="border-2">Author</th>
                            <th className="border-2">Category</th>
                        </tr>
                        <tr>
                            <td className="border-2">No</td>
                            <td className="border-2">Item Name</td>
                            <td className="border-2">Description</td>
                            <td className="border-2">Stock</td>
                            <td className="border-2">Price</td>
                            <td className="border-2">Image Url</td>
                            <td className="border-2">Author</td>
                            <td className="border-2">Category</td>
                        </tr>
                    </table>
                </div>
            </div>
        </>
    )
}

export default Product