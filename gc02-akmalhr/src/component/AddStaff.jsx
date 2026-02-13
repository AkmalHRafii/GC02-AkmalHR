import axios from "axios"
import Toastify from 'toastify-js'


function AddStaff() {

    const [email, setEmail] = useState(``)
    const [password, setPassword] = useState(``)

    async function handleLogin(e) {
        e.preventDevault()
        try {
            const { data } = await axios.post(`http://sub.00batsu.online/user/register`, { email, password })

            Toastify({
                text: "Success Add New Staff",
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
                <div className="border-b-black border-2 h-70 rounded-md p-3 bg-amber-700">
                    <form onSubmit={handleLogin}>
                        <h2 className="text-center text-4xl gap-5 mb-3">Log in</h2>
                        <label className="text-2xl">E-mail</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50" type="text" name="email" placeholder="email@mail.com" onChange={(e) => setEmail(e.target.value)} /><br></br>
                        <label className="text-2xl">Password</label><br></br>
                        <input className="border-2 rounded-md bg-gray-50" type="password" name="password" onChange={(e) => setPassword(e.target.value)} /><br></br>
                        <button className="border-2 rounded-md mt-5 p-1 w-auto bg-zinc-400 hover:bg-zinc-700">Log in</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddStaff