import { NavLink, useNavigate } from "react-router"
import brokenImg from "../assets/brokenImg"
import rupiah from "../assets/RpFormat"

function ProductCard({ product }) {
    const navigate = useNavigate()
    function toDetail() {
        navigate(`/${product.id}`)
    }
    return (
        <>
            <div key={product.id} className="flex w-80 h-90 flex-nowrap gap-4 m-4">
                <div className="w-80 h-90 border-2 gap-1 rounded-md bg-lime-200 p-1 pl-2 hover:bg-lime-400 flex flex-nowrap" onClick={toDetail}>
                    <div className="w-full flex align-middle justify-center items-center">
                        <img className="max-h-40" src={product.imageUrl === "" ? brokenImg : product.imageUrl} />
                    </div>
                    <div className="bg-white rounded-md p-2 max-w-1/2 flex flex-col">
                        <h2 className="p-2">Item Name: {product.name} </h2>
                        <p className="p-2">Price: {rupiah(product.price)} </p>
                        <p className="p-2">Category: {product.Category.name} </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductCard