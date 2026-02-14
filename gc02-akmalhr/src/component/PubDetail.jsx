import axios from "axios"
import NavBar from "./Navbar"

function Detail() {
    
    return (
        <>
            <NavBar />
            <div className="h-screen justify-center items-center flex bg-neutral-300">
                <div className="border-b-black border-2 h-70 rounded-md p-3 bg-amber-700">
                    <img className="max-h-24" src=""/>
                    <h2>Item Name: </h2>
                    <p>Description: </p>
                    <p>Stock: </p>
                    <p>Price: </p>
                    <p>Category: </p>
                </div>
            </div>
            
        </>
    )
}

export default Detail