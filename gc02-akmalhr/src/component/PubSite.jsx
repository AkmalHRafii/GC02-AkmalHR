import axios from "axios"
import { useEffect, useState } from "react"
import ProductCard from "./PCard"
import NavBar from "./Navbar"

function Pubsite() {
    const [product, setProduct] = useState([])
    const [search, setSearch] = useState(``)
    const [loading, setLoading] = useState(false)

    async function fetchProduct() {
        try {
            setLoading(true)
            const {data} = await axios.get(`http://sub.00batsu.online/pub/product?search=${search}`)
            setProduct(data.products)
            console.log(data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchProduct()
    }, [search])
    return (
        <>
            <NavBar />
            <div>
                <div>
                    <input className="h-full w-full bg-white border-2 rounded-md" type="search" name="search" id="search" placeholder="search by product name" onChange={(e) => setSearch(e.target.value)}/>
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
        </>
    )
}

export default Pubsite