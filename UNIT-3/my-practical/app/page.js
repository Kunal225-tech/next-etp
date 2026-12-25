// // import { addStudent } from "./action";

// // export default function Home() {

// //     return (
// //         <form action={addStudent}>
// //             <input name="name" placeholder="Name" />

// //             <input name="age" placeholder="Age" />

// //             <button type="submit">Add Student</button>
// //         </form>
// //     );
// // }

// "use client";
// import { useState } from "react";

// export default function Home(){
//     const [email,setEmail] = useState("");
//     const [password,setPassword] = useState("");
//     const [error,setError] = useState("");

//     function handleSubmit(e) {
//         e.preventDefault();
//         if(!email.includes("@")){
//             setError("Invalid Email");
//             return;
//         }
//         if(password.length < 8){
//             setError("Password must be 8 characters");
//             return;
//         }
//         setError("");
//         alert("Login Successful");
//     }
//     return(
//         <form onSubmit={handleSubmit}>
//             <input
//                 placeholder="Email"
//                 onChange={e => setEmail(e.target.value)}
//             />
//             <input
//                 type="password"
//                 placeholder="Password"
//                 onChange={e => setPassword(e.target.value)}
//             ></input>
//             <p>{error}</p>
//             <button>Login</button>
//         </form>
//     )
// }


// "use client";
// export default function Home() {
//     async function handleUpload(e) {
//         e.preventDefault();
//         const formData = new FormData(e.target);
//         const res = await fetch("/api/upload", {
//             method: "POST",
//             body: formData
//         });
//         const data = await res.json();
//         console.log(data);
//     }
//     return (
//         <form onSubmit={handleUpload}>
//             <input type="file" name="file" />
//             <button>Upload</button>
//         </form>
//     );
// }

