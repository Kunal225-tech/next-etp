"use client"
import { use, useState } from "react"
import { useRouter } from "next/navigation"

// export default function Login(){
//     const [email,setEmail] = useState("")
//     const [password,setPassword] = useState("")
//     const [error,setError] = useState("")
//     const router = useRouter()

//     function handleLogin(e) {
//         e.preventDefault()
//         if(email === "test@gmail.com" && password === "123456"){
//             localStorage.setItem("user",email);
//             router.push("/dashboard")
//         }
//         else{
//             setError("Invalid email or password")
//         }
//     }
//     return (
//         <>
//         <div>
//             <h1 style={{textAlign : "center"}}>Login Page</h1>
//             <form onSubmit={handleLogin}>
//                 <input
//                     type ="email"
//                     placeholder="Email"
//                     onChange={(e) => setEmail(e.target.value)}
//                 ></input>
//                 <input
//                     type ="password"
//                     placeholder="Password"
//                     onChange={(e) => setPassword(e.target.value)}
//                 ></input>
//                 <button type="submit">Login</button>
//             </form>
//             {error && <p style={{color:"red"}}>{error}</p>}
//         </div>
//         </>
//     )
// }



export default function Login() {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const router = useRouter();
    function handlelogin(e){
        e.preventDefault();
        if(email === "admin@gmail.com" && password === "123456"){
            localStorage.setItem("role","admin");
            localStorage.setItem("user",email);
            router.push("/admin");
        }
        else if(email === "student@gmail.com" && password === "123456"){
            localStorage.setItem("role","student");
            localStorage.setItem("user",email);
            router.push("/dashboard");
        }
        else{
            alert("Invalid User")
        }
    }
    return(
        <>
        <h1>Login Page</h1>
        <form onSubmit={handlelogin}>
            <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            ></input>
            <br/>
            <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            ></input>
            <br/>
            <button type="submit">Submit</button>
        </form>
        </>
    )
}