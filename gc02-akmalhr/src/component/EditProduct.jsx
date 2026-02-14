import axios from "axios"
import { useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react"
import Toastify from 'toastify-js'
import NavBar from "./Navbar"

function EditProduct() {
    const { id } = useParams()
    const [product, setProduct] = useState([])
    const [name, setName] = useState(``)
    const [description, setDescription] = useState(``)
    const [price, setPrice] = useState(``)
    const [stock, setStock] = useState(``)
    const [categoryId, setCategory] = useState(``)
    const navigate = useNavigate()

    async function EditP() {
        try {
            const { data } = await axios.put(`http://sub.00batsu.online/product/${id}`, { name, description, stock, price, categoryId }, {
                headers: {
                    Authorization: `Bearer ${localStorage.access_token}`
                }
            })
            Toastify({
                text: "Success Edit Product",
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
            navigate("/")
        } catch (error) {
            Toastify({
                text: "Gagal Edit Product",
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

    async function fetchProduct() {
        try {

            const { data } = await axios.get(`${baseUrl}/pub/product/${id}`)

            setProduct(data)
            console.log(data)
        } catch (error) {

        }
    }
    useEffect(() => {
        fetchProduct()
    }, [])
    return (
        <>
            <NavBar />
            <div className="h-screen justify-center items-center flex bg-neutral-300">
                <div className="border-b-black border-2 h-fit w-fit rounded-md p-3 bg-amber-700">
                    <form action={EditP}>
                        <div className="flex flex-col">
                            <label className="text-center text-4xl gap-5 mb-3">Edit Product</label>
                            <label className="text-2xl p-2">Product Name</label>
                            <input className="border-2 rounded-md bg-gray-50" type="text" value={product.name} onChange={(e) => setName(e.target.value)} />
                            <label className="text-2xl p-2">Description</label>
                            <input className="border-2 rounded-md bg-gray-50 h-50 w-100 text-start text-pretty" type="text" value={product.description} onChange={(e) => setDescription(e.target.value)} />
                            <label className="text-2xl p-2">Price</label>
                            <input className="border-2 rounded-md bg-gray-50" type="number" value={product.price} onChange={(e) => setPrice(e.target.value)} />
                            <label className="text-2xl p-2">Stock</label>
                            <input className="border-2 rounded-md bg-gray-50" type="number" value={product.stock} onChange={(e) => setStock(e.target.value)} />
                            <label className="text-2xl p-2">Category</label>
                            <select className="border bg-gray-200" onChange={(e) => setCategory(e.target.value)}>
                                <option value={"1"}>Elektronik</option>
                                <option value={"2"}>Gadged</option>
                                <option value={"3"}>Hobby</option>
                            </select>
                            <button className="border-2 rounded-md mt-5 p-1 w-auto bg-zinc-400 hover:bg-zinc-700">Edit Product</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default EditProduct