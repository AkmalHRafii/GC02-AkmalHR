import axios from "axios"


function ProductImage() {
    return (
        <>
        <form action={""} method="" encType="">
            <label>Select image to upload</label>
            <input type="file" name="imageUrl" accept="image/*"/>
            <button>Upload</button>
        </form>
        </>
    )
}

export default ProductImage