import axios from "axios"

function Product() {
    return (
        <>
        <div>
            <h2>Product List</h2>
            <table>
                <tr>
                    <th>No</th>
                    <th>Item Name</th>
                    <th>Description</th>
                    <th>Stock</th>
                    <th>Price</th>
                    <th>Image URL</th>
                    <th>Author</th>
                    <th>Category</th>
                </tr>
                <tr>
                    <td>No</td>
                    <td>Item Name</td>
                    <td>Description</td>
                    <td>Stock</td>
                    <td>Price</td>
                    <td>Image Url</td>
                    <td>Author</td>
                    <td>Category</td>
                </tr>
            </table>
        </div>
        </>
    )
}

export default Product