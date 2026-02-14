import axios from "axios"
import NavBar from "./Navbar"

function ProductImage({product}) {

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
    return (
        <>
            <NavBar />
            <div className="h-screen bg-emerald-200 flex justify-center items-center">
                <div className="bg-blue-500 w-fit h-1/4 flex flex-col flex-nowrap border rounded-md">
                    <form className="flex flex-col items-center" action={""} method="" encType="">
                        <label className="text-3xl text-center m-5">Select image to upload</label>
                        <input className="border justify-center items-center m-5" type="file" name="imageUrl" accept="image/*" />
                        <button className="border m-5">Upload</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default ProductImage