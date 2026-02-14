import axios from "axios"
import NavBar from "./Navbar"


function Category() {
    return (
        <>
            <NavBar />
            <div className="h-screen bg-gray-700">
                <h2 className="text-center text-7xl">Category List</h2>
                <div className="w-screen flex justify-center mt-10">
                    <table className="border-2 w-1/3 bg-gray-400">
                        <tr className="border-2">
                            <th className="border-2">No</th>
                            <th>Category</th>
                        </tr>
                        <tr className="border-2">
                            <td className="border-2 text-center">1</td>
                            <td className=" text-center">Elektronik</td>
                        </tr>
                        <tr className="border-2">
                            <td className="border-2 text-center">2</td>
                            <td className=" text-center">Gadged</td>
                        </tr>
                        <tr className="border-2">
                            <td className="border-2 text-center">3</td>
                            <td className=" text-center">Hobby</td>
                        </tr>
                    </table>
                </div>
            </div>
        </>
    )
}

export default Category