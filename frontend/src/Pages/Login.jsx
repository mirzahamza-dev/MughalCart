import { useState } from "react";
import {useNavigate} from "react-router-dom"
import { saveToken } from "../utils/auth";

function Login(){
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL
    const [form ,setForm] = useState({username:"",password:""});
    const [message, setMessage] = useState("")
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({...form,[e.target.name]: e.target.value})
    }
    const handleSubmit =async (e)=> {
        e.preventDefault();
        setMessage("")
        try {
            const res = await fetch(`${BASEURL}/token/`, {
                method: "POST",
                headers:{
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form)
            })
            const data = await res.json()
            if(res.ok){
                saveToken(data)
                setMessage("Login successfully")
                setTimeout(()=>{
                    navigate("/")
                },800);
            }else{
                setMessage(data.detail || "Login failed: Please Try Again")
            }
        } catch (error) {
            setMessage("An error occurred: Please try again")
        }
    }
    return (
<div className="flex min-h-screen items-center justify-center p-6">
    <div className="max-w-full w-full bg-white p-6 rounded-md shadow">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
            <input name="username"
            onChange={handleChange}
            value={form.username}
            placeholder="Username"
            required
            className="w-full p-2 border rounded"
            />
            <input name="password"
            type="password"
            onChange={handleChange}
            value={form.password}
            placeholder="Password"
            required
            className="w-full p-2 border rounded"
            />
            <button className="w-full bg-blue-500 text-white py-3 rounded">
                Login
            </button>
        </form>
        {message && <p className="mt-3 text-sm">{message}</p>}
        <div className="mt-4 text-sm">
            Don't have an account?{""}
            <a href="/signup" className="text-blue-800 hover:underline">
            Sign Up            
            </a>
        </div>

    </div>
</div>

    )
}

export default Login