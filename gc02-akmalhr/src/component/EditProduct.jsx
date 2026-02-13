import axios from "axios"
import Toastify from 'toastify-js'

function EditProduct( {product}) {
    const [name, setName] = useState(``)
    const [description, setDescription] = useState(``)
    const [price, setPrice] = useState(``)
    const [stock, setStock] = useState(``)
    const [categoryId, setCategory] = useState(``)

    async function EditP() {
        try {
            const { data } = await axios.put(`http://sub.00batsu.online/product/${product.id}`, {name, description, stock, price, categoryId})
            alert("Product diedit")
        } catch (error) {
            alert("Gagal")
        }
    }
    return (
        <>
            <div className="h-screen justify-center items-center flex bg-neutral-300">
                <div className="border-b-black border-2 h-70 rounded-md p-3 bg-amber-700">
                    <form action={EditP}>
                        <label className="text-center text-4xl gap-5 mb-3">Add Product</label>
                        <label className="text-2xl">Product Name</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50" type="text" name="name" value={product.name} onChange={(e) => setName(e.target.value)}/><br></br>
                        <label className="text-2xl">Description</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50" type="text" name="description" value={product.description} onChange={(e) => setDescription(e.target.value)}/><br></br>
                        <label className="text-2xl">Price</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50" type="number" name="price" value={product.price} onChange={(e) => setPrice(e.target.value)}/><br></br>
                        <label className="text-2xl">Stock</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50" type="number" name="stock" value={product.stock} onChange={(e) => setStock(e.target.value)}/><br></br>
                        <label className="text-2xl">Category</label><br></br>
                        <select name="categoryId" onChange={(e) => setCategory(e.target.value)}>
                            <option value={"1"}>Elektronik</option>
                            <option value={"2"}>Gadged</option>
                            <option value={"3"}>Hobby</option>
                        </select>
                        <button className="border-2 rounded-md mt-5 p-1 w-auto bg-zinc-400 hover:bg-zinc-700">Edit Product</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default EditProduct