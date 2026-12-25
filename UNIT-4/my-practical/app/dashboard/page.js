// "use client";

// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

// export default function Dashboard() {
//     const [user, setUser] = useState("");
//     const router = useRouter();

//     useEffect(() => {
//         const loggedInUser = localStorage.getItem("user");

//         if (loggedInUser) {
//             setUser(loggedInUser);
//         } else {
//             router.push("/login");
//         }
//     }, []);

//     function handleLogout() {
//         localStorage.removeItem("user");
//         router.push("/login");
//     }

//     return (
//         <div>
//             <h1>Welcome {user}</h1>
//             <button onClick={handleLogout}>Logout</button>
//         </div>
//     );
// }

"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Student() {
    const [user, setUser] = useState("");
    const router = useRouter();

    useEffect(() => {
        const role = localStorage.getItem("role");

        if (role === "student") {
            setUser(localStorage.getItem("user"));
        } else {
            router.push("/login");
        }
    }, []);

    if (!user) return <h2>Loading...</h2>;
    function handlelogout(){
        localStorage.removeItem("role");
        router.push("/login")
    }
    return (
        <div>
            <h1>Student Dashboard</h1>
            <h2>Welcome {user}</h2>
            <button onClick={handlelogout}>Logout</button>
        </div>
    );
}