import axios from "axios"
import { useState } from "react"
import Toastify from 'toastify-js'
import NavBar from "./Navbar"


function AddProduct() {
    const [name, setName] = useState(``)
    const [description, setDescription] = useState(``)
    const [price, setPrice] = useState(``)
    const [stock, setStock] = useState(``)
    const [categoryId, setCategory] = useState(``)

    async function AddP() {
        try {
            const { data } = await axios.post(`http://sub.00batsu.online/product`, { name, description, stock, price, categoryId }, {
                headers: {
                    Authorization: `Bearer ${localStorage.access_token}`
                }
            })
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
                text: `Gagal tambah Product`,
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
            <NavBar />
            <div className="h-screen justify-center items-center flex bg-neutral-300">
                <div className="border-b-black border-2 h-fit w-fit rounded-md p-3 bg-amber-700">
                    <form action={AddP}>
                        <div className="flex flex-col">
                            <label className="text-center text-4xl gap-5 mb-3">Add Product</label>
                            <label className="text-2xl p-2">Product Name</label>
                            <input className="border-2 rounded-md bg-gray-50" type="text" name="name" onChange={(e) => setName(e.target.value)} />
                            <label className="text-2xl p-2">Description</label>
                            <input className="border-2 rounded-md bg-gray-50 h-50 w-100 text-start text-pretty" type="text" name="description" onChange={(e) => setDescription(e.target.value)} />
                            <label className="text-2xl p-2">Price</label>
                            <input className="border-2 rounded-md bg-gray-50" type="number" name="price" onChange={(e) => setPrice(e.target.value)} />
                            <label className="text-2xl p-2">Stock</label>
                            <input className="border-2 rounded-md bg-gray-50" type="number" name="stock" onChange={(e) => setStock(e.target.value)} />
                            <label className="text-2xl p-2">Category</label>
                            <select className="border bg-gray-200" name="categoryId" onChange={(e) => setCategory(e.target.value)}>
                                <option value={"1"}>Elektronik</option>
                                <option value={"2"}>Gadged</option>
                                <option value={"3"}>Hobby</option>
                            </select>
                            <button className="border-2 rounded-md mt-5 p-1 w-auto bg-zinc-400 hover:bg-zinc-700">Add Product</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddProduct