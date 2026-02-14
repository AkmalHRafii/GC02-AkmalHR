import axios from "axios"
import { useEffect, useState } from "react"
import NavBar from "./Navbar"
import baseUrl from "../assets/url"


function Category() {
    const [category, setCategory] = useState([])

    async function fetchCategory() {
        try {
            
            const { data } = await axios.get(`${baseUrl}/category`, {
                headers: {
                    Authorization: `Bearer ${localStorage.access_token}`
                }
            })
            setCategory(data.categories)
            
            console.log(data.categories)
        } catch (error) {
            console.log(error)
        } 
    }
    useEffect(() => {
        fetchCategory()
    },[])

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
                        {category.map((category) => {
                                return (
                                    <tr key={category.id}>
                                        <td className="border-2">{category.id}</td>
                                        <td className="border-2">{category.name}</td>
                                    </tr>
                                )
                            })}
                    </table>
                </div>
            </div>
        </>
    )
}

export default Category