import axios from "axios"
import { useEffect, useState } from "react"
import ProductCard from "./PCard"

function Pubsite() {
    const [product, setProduct] = useState([])
    const [search, setSearch] = useState(``)
    const [loading, setLoading] = useState(false)

    async function fetchProduct() {
        try {
            setLoading(true)
            const {data} = await axios.get(`http://sub.00batsu.online/pub/product?search=${search}`)
            setProduct(data.data)
            console.log(product)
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
            <div className="h-screen bg-emerald-200">
                <div>
                    <input className="h-full w-full bg-white border-2 rounded-md" type="search" name="search" id="search" placeholder="search by product name" onChange={(e) => setSearch(e.target.value)}/>
                </div>
            </div>

            {loading ? (
                <>
                    <div>
                        <h2>Product lagi diambil</h2>
                    </div>
                </>
            ) : (
                <>
                    <div>
                        <main>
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