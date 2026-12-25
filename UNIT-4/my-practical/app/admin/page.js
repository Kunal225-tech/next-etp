"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Admin() {
    const [user, setUser] = useState("");
    const router = useRouter();

    useEffect(() => {
        const role = localStorage.getItem("role");

        if (role === "admin") {
            setUser(localStorage.getItem("user"));
        } else {
            router.push("/login");
        }
    }, []);

    if (!user) return <h2>Loading...</h2>;

    return (
        <div>
            <h1>Admin Dashboard</h1>
            <h2>Welcome {user}</h2>
        </div>
    );
}