import axios from "axios"
import { useEffect, useState } from "react"
import ProductCard from "./PCard"
import NavBar from "./Navbar"
import baseUrl from "../assets/url"

function Pubsite() {
    const [product, setProduct] = useState([])
    const [search, setSearch] = useState(``)
    const [loading, setLoading] = useState(false)
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPage, setTotalPage] = useState(0)
    const pages = generatePage()
    

    async function fetchProduct() {
        try {
            setLoading(true)
            const {data} = await axios.get(`${baseUrl}/pub/product?search=${search}&page=${currentPage}`)
            setProduct(data.products)
            setTotalPage(data.totalPages)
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

    useEffect(() => {
        fetchProduct()
    }, [currentPage])
    return (
        <>
            <NavBar />
            <div>
                <div>
                    <form onSubmit={handleSearch}>
                        <input className="h-full w-full bg-white border-2 rounded-md" type="search" name="search" id="search" placeholder="search by product name" onChange={(e) => setSearch(e.target.value)}/>
                    </form>
                </div>
            </div>

            {loading ? (
                <>
                    <div className="h-screen justify-center items-center">
                        <h2 className="text-center text-5xl">Product lagi diambil...</h2>
                    </div>
                </>
            ) : (
                <>
                    <div>
                        <main className="flex flex-wrap h-screen bg-emerald-200 justify-center">
                            {product.map((product) => {
                                return (
                                    <ProductCard key={product.id} product={product} />
                                )
                            })}
                        </main>
                    </div>
                </>
                )
            }
            <nav className="flex justify-center items-center gap-x-2">
                <button type="button" className="flex justify-center items-center" onClick={prevP} disabled={currentPage <= 1 ? true : false}><span>Prev</span></button>
                <div className="flex justify-center items-center gap-x-2">
                    {pages.map((page) => {
                        return (
                            <div key={page}>
                                <button type="button" className="flex justify-center items-center" onClick={() => handlePage(page)}>{page}</button>
                            </div>
                        )
                    })}
                </div>
                <button type="button" className="flex justify-center items-center" onClick={nextP} disabled={currentPage >= totalPage ? true : false}><span>Next</span></button>
            </nav>
        </>
    )
}

export default Pubsite