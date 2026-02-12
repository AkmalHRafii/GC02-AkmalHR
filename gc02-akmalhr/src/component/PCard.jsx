function ProductCard({product}) {
    return (
        <>
            <div key={product.id} className="flex w-72 h-72 flex-nowrap">
                <div className="w-72 h-72 border-2 gap-1 rounded-md">
                    <img className="max-h-40" src={product.imageUrl}/>
                    <h2>Item Name: {product.name} </h2>
                    <p>Description: {product.description} </p>
                    <p>Stock: {product.stock} </p>
                    <p>Price: {product.price} </p>
                    <p>Category: {product.Category.name} </p>
                </div>
            </div>
        </>
    )
}

export default ProductCard