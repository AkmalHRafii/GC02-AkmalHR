import axios from "axios"
import { useState } from "react"
import Toastify from 'toastify-js'


function AddProduct() {
    const [name, setName] = useState(``)
    const [description, setDescription] = useState(``)
    const [price, setPrice] = useState(``)
    const [stock, setStock] = useState(``)
    const [categoryId, setCategory] = useState(``)

    async function AddP() {
        try {
            const { data } = await axios.post(`http://sub.00batsu.online/product`, { name, description, stock, price, categoryId })
            Toastify({
                text: "Success Add New Product",
                duration: 3000,
                newWindow: true,
                close: true,
                gravity: "top", // `top` or `bottom`
                position: "center", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "linear-gradient(to right, #00b09b, #96c93d)",
                },
            }).showToast();
        } catch (error) {
            Toastify({
                text: error.response.data.message,
                duration: 3000,
                newWindow: true,
                close: true,
                gravity: "top", // `top` or `bottom`
                position: "center", // `left`, `center` or `right`
                stopOnFocus: true, // Prevents dismissing of toast on hover
                style: {
                    background: "linear-gradient(to right, #00b09b, #96c93d)",
                },
            }).showToast();
        }
    }
    return (
        <>
            <div className="h-screen justify-center items-center flex bg-neutral-300">
                <div className="border-b-black border-2 h-fit w-fit rounded-md p-3 bg-amber-700">
                    <form action={AddP}>
                        <label className="text-center text-4xl gap-5 mb-3">Add Product</label><br></br>
                        <label className="text-2xl">Product Name</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50" type="text" name="name" onChange={(e) => setName(e.target.value)} /><br></br>
                        <label className="text-2xl">Description</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50" type="text" name="description" onChange={(e) => setDescription(e.target.value)} /><br></br>
                        <label className="text-2xl">Price</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50" type="number" name="price" onChange={(e) => setPrice(e.target.value)} /><br></br>
                        <label className="text-2xl">Stock</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50" type="number" name="stock" onChange={(e) => setStock(e.target.value)} /><br></br>
                        <label className="text-2xl">Category</label><br></br>
                        <select name="categoryId" onChange={(e) => setCategory(e.target.value)}>
                            <option value={"1"}>Elektronik</option>
                            <option value={"2"}>Gadged</option>
                            <option value={"3"}>Hobby</option>
                        </select><br></br>
                        <button className="border-2 rounded-md mt-5 p-1 w-auto bg-zinc-400 hover:bg-zinc-700">Add Product</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddProduct