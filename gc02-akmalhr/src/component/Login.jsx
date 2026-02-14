import axios from "axios"
import { useState } from "react"
import { NavLink, useNavigate } from "react-router"
import Toastify from 'toastify-js'
import baseUrl from "../assets/url"

function Login() {

    const [email, setEmail] = useState(``)
    const [password, setPassword] = useState(``)
    const navigate = useNavigate()

    async function handleLogin(e) {
        e.preventDefault()
        try {
            

            const { data } = await axios.post(`${baseUrl}/user/login`, { email, password })
            
            localStorage.setItem(`access_token`, data.data.access_token)
            console.log(data)
            Toastify({
                text: `Welcome ${email}`,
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
            console.log(error)
            Toastify({
                text: `Gagal Log in`,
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
                <div className="border-b-black border-2 h-80 w-60 rounded-md p-3 bg-amber-700 flex-col">
                    <h2 className="text-center text-4xl gap-5 mb-3">Log in</h2>
                    <form onSubmit={handleLogin}>
                        <label className="text-2xl">E-mail</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50 w-full" type="email" id="email" placeholder="email@mail.com" autoComplete="current-email" onChange={(e) => setEmail(e.target.value)} /><br></br>
                        <label className="text-2xl">Password</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50 w-full" type="password" id="password" autoComplete="current-password" onChange={(e) => setPassword(e.target.value)} /><br></br>
                        <button className="border-2 rounded-md mt-5 p-1 w-full bg-zinc-400 hover:bg-zinc-700">Log in</button><br></br>
                    </form>
                    <NavLink to="/">
                            <label>Back</label>
                    </NavLink>
                </div>
            </div>
        </>
    )
}

export default Login