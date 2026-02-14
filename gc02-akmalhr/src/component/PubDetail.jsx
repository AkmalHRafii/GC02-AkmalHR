import axios from "axios"
import NavBar from "./Navbar"
import { useEffect, useState } from "react"
import { useParams } from "react-router"
import baseUrl from "../assets/url"
import brokenImg from "../assets/brokenImg"
import rupiah from "../assets/RpFormat"

function Detail() {
    const {id} = useParams()
    const [product, setProduct] = useState([])
    

    async function fetchProduct() {
        try {
            
            const {data} = await axios.get(`${baseUrl}/pub/product/${id}`)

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
            <div className="h-screen justify-center items-center flex bg-emerald-200">
                <div className="border-b-black border-2 h-100 w-100 rounded-md p-3 bg-lime-200">
                    <h2 className="text-center text-4xl bg-fuchsia-100 rounded-t-md border">{product.name} </h2>
                    <div className="w-full flex justify-center border">
                        <img className="max-h-40" src={product.imageUrl === "" ? brokenImg : product.imageUrl} />
                    </div>
                    <p className="text-2xl text-center bg-amber-50 rounded-b-md border">{product.description} </p>
                    <p className="text-2xl">Stock: {product.stock} </p>
                    <p className="text-2xl">Price: {rupiah(product.price)} </p>
                </div>
            </div>
            
        </>
    )
}

export default Detail