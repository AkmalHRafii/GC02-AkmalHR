import axios from "axios"


function AddStaff(){
    return (
        <>
            <form action={""}>
                <label>Add Staff</label>
                <label>E-mail</label>
                <input type="text" name="email"/>
                <label>Password</label>
                <input type="password" name="password"/>
                <button>Add Staff</button>
            </form>
        </>
    )
}