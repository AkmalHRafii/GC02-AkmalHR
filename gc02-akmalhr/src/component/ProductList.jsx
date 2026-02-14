import axios from "axios"
import { useEffect, useState } from "react"
import NavBar from "./Navbar"
import baseUrl from "../assets/url"
import rupiah from "../assets/RpFormat"
import { useNavigate } from "react-router"
import Plist from "./PListT"

function Product() {
    const [product, setProduct] = useState([])
    const [search, setSearch] = useState(``)
    const [loading, setLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPage, setTotalPage] = useState(0)
    const pages = generatePage()
    const navigate = useNavigate()

    async function fetchProduct() {
        try {
            setLoading(true)
            const { data } = await axios.get(`${baseUrl}/product?search=${search}`, {
            headers: {
                    Authorization: `Bearer ${localStorage.access_token}`
                }
        })
            setProduct(data)
            // setTotalPage(data.totalPages)
            console.log(data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    function handleSearch(e) {
        e.preventDefault()
        fetchProduct()
    }

    function generatePage() {
        const array = []
        for (let i = 1; i <= totalPage; i++) {
            array.push(i)
        }
        return array
    }

    function handlePage(page) {
        setCurrentPage(page)
    }

    function prevP() {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1)
        }
    }

    function nextP() {
        if (currentPage < totalPage) {
            setCurrentPage(currentPage + 1)
        }
    }

    function EditB() {
        navigate(`/product/edit/${product.id}`)
    }

    function UploadImg() {
        navigate(`/product/${product.id}/upload`)
    }

    useEffect(() => {
        fetchProduct()
    }, [])
    return (
        <>
            <NavBar />
            <div>
                <div>
                    <form onSubmit={handleSearch}>
                        <input className="h-full w-full bg-white border-2 rounded-md" type="search" name="search" id="search" placeholder="search by product name" onChange={(e) => setSearch(e.target.value)} />
                    </form>
                </div>
            </div>

            {loading ? (
                <>
                    <div className="h-screen justify-center items-center bg-neutral-800">
                        <h2 className="text-center text-5xl text-indigo-300">Product lagi diambil...</h2>
                    </div>
                </>
            ) : (
                <div className="h-screen bg-gray-700">
                    <h2 className="text-center text-7xl">Product List</h2>
                    <div className="w-screen flex justify-center mt-10">
                        <table className="border-2 w-3/4 bg-gray-400">
                            <tr className="border-2 gap-2">
                                <th className="border-2 p-2">ID</th>
                                <th className="border-2">Item Name</th>
                                <th className="border-2">Description</th>
                                <th className="border-2">Stock</th>
                                <th className="border-2">Price</th>
                                <th className="border-2">Image URL</th>
                                <th className="border-2">Author</th>
                                <th className="border-2">Category</th>
                                <th>Action</th>
                            </tr>
                            {product.map((product) => {
                                return (
                                    <Plist key={product.id} product={product} fetchProduct={fetchProduct} />
                                )
                            })}

                        </table>
                    </div>
                </div>
            )
            }
        </>
    )
}

export default Product