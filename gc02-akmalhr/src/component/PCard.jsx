import brokenImg from "../assets/brokenImg"
import rupiah from "../assets/RpFormat"

function ProductCard({ product }) {

    return (
        <>
            <div key={product.id} className="flex w-80 h-90 flex-nowrap gap-4 m-4">
                <div className="w-80 h-90 border-2 gap-1 rounded-md bg-lime-200 p-1 pl-2">
                    <div className="w-full flex justify-center">
                        <img className="max-h-40" src={product.imageUrl === "" ? brokenImg : product.imageUrl} />
                    </div>
                    <h2>Item Name: {product.name} </h2>
                    <p>Description: {product.description} </p>
                    <p>Stock: {product.stock} </p>
                    <p>Price: {rupiah(product.price)} </p>
                    <p>Category: {product.Category.name} </p>
                </div>
            </div>
        </>
    )
}

export default ProductCard