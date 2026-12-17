import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Signup(){
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL
    const [form, setForm] = useState({username:"", email:"", password:"", password2:""});
    const [msg,setMsg] = useState("");
    const nav = useNavigate();
    const navigate = useNavigate()
     const handleChange = (e) => {
            setForm({...form,[e.target.name]: e.target.value})
        }
        const handleSubmit =async (e)=> {
            e.preventDefault();
            setMsg("")
            try {
                const res = await fetch(`${BASEURL}/register/`, {
                    method: "POST",
                    headers:{
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(form)
                })
                const data = await res.json()
                if(res.ok){
                    setMsg("Account created: redirecting to login.....")
                    setTimeout(()=>{
                        navigate("/login")
                    },1000);
                }else{
                    setMsg(data.username || data.password || JSON.stringify(data))
                }
            }catch (err) {
                console.error(err)
                setMsg("Signup failed")
            }
        }

        return(
            <div className="min-h-screen flex items-center justify-center p-6">
                <div className="max-w-md w-full bg-white p-6 rounded shadow">
                    <h2 className="text-2xl font-bold mb-4 ">SignUp</h2>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                     name="username"
                     onChange={handleChange}
                     value={form.username}
                     placeholder="Username"
                     required
                     />
                     <input type="email"
                     name="email"
                     onChange={handleChange}
                     value={form.email}
                     placeholder="Email"
                     required
                     />
                     <input type="password"
                     name="password"
                     onChange={handleChange}
                     value={form.password}
                     placeholder="Password"
                     required
                     />
                     <input type="password"
                     name="password2"
                     onChange={handleChange}
                     value={form.password2}
                     placeholder="2nd Password"
                     required
                     />
                     <button className="w-full bg-blue-500 text-white py-2 rounded">
                         Create Account</button>
                </form>
                {msg && <p className="mt-3 text-sm">{msg}</p>}
                </div>
            </div>
        )

}

export default Signup