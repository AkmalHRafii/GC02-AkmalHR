import axios from "axios"
import { useEffect, useState } from "react"
import NavBar from "./Navbar"
import baseUrl from "../assets/url"
import rupiah from "../assets/RpFormat"
import { useNavigate } from "react-router"
import Toastify from 'toastify-js'

function Plist({ product, fetchProduct }) {
    const navigate = useNavigate()
    function EditB() {
        navigate(`/product/edit/${product.id}`)
    }

    function UploadImg() {
        navigate(`/product/${product.id}/upload`)
    }
    async function handleUpload(e) {
        try {
            const formData = new FormData()
            formData.append("imageUrl", e.target.files[0])

            const { data } = await axios.patch(`${baseUrl}/product/${product.id}/upload`, formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.access_token}`
                }
            })
            Toastify({
                text: `Gambar ${product.name} sudah diubah`,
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
                text: `Gambar ${product.name} gagal diubah`,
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
    async function handleDelete() {
        try {
            let { data } = await axios.delete(`${baseUrl}/product/${product.id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.access_token}`
                }
            })
            fetchProduct()
            Toastify({
                text: `${product.name} sudah dihapus`,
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
                text: `${product.name} gagal dihapus`,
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
            <tr key={product.id}>
                <td className="border-2 text-center">{product.id}</td>
                <td className="border-2">{product.name}</td>
                <td className="border-2">{product.description}</td>
                <td className="border-2 text-center">{product.stock}</td>
                <td className="border-2">{rupiah(product.price)}</td>
                <td className="border-2">{product.imageUrl}</td>
                <td className="border-2">{product.Author.email}</td>
                <td className="border-2">{product.Category.name}</td>
                <td className="border flex gap-2 justify-center items-center">
                    <button className="rounded-sd hover:bg-neutral-500" onClick={EditB}>Edit</button>
                    <button className="rounded-sd hover:bg-neutral-500" onClick={handleDelete}>Delete</button>
                    <label className="rounded-sd hover:bg-neutral-500"><input className="hidden" type="file" name="imageUrl" accept="image/*" onChange={handleUpload} />Change Image</label>
                </td>
            </tr>
        </>
    )
}

export default Plist