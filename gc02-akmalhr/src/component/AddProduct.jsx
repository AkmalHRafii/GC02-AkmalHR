function AddProduct() {
    return (
        <>
            <form action={""}>
                <label>Add Product</label>
                <label>Product Name</label>
                <input type="text" name="name"/>
                <label>Description</label>
                <input type="text" name="description"/>
                <label>Price</label>
                <input type="number" name="price"/>
                <label>Stock</label>
                <input type="number" name="stock"/>
                <label>Category</label>
                <select name="categoryId">
                    <option value={"1"}>Elektronik</option>
                    <option value={"2"}>Gadged</option>
                    <option value={"3"}>Hobby</option>
                </select>
                <button>Add Product</button>
            </form>
        </>
    )
}