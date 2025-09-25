import React, { useState, useEffect } from "react"
import { auth, db } from "../firebase"
import { collection, getDocs, doc, getDoc, setDoc } from "firebase/firestore"
import { signOut } from "firebase/auth"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/navbar"
import "./AdminProfile.css"

export default function AdminProfile() {
    const [user, setUser] = useState(null)
    const [userCount, setUserCount] = useState(0)
    const [loading, setLoading] = useState(true)
    const [adminName, setAdminName] = useState("")
    const navigate = useNavigate()

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (u) => {
            if (!u) return navigate("/")

            try {
                // Verify admin role
                const adminRef = doc(db, "users", u.uid)
                const adminSnap = await getDoc(adminRef)

                if (!adminSnap.exists() || adminSnap.data().role !== "Admin") {
                    alert("Access denied. You are not Admin.")
                    return navigate("/")
                }

                setUser(u)
                setAdminName(adminSnap.data().name || "")

                // Fetch total number of users only
                const usersSnapshot = await getDocs(collection(db, "users"))
                setUserCount(usersSnapshot.size)
            } catch (err) {
                console.error("Firestore fetch error:", err)
                alert("Error fetching data. Check console for details.")
            } finally {
                setLoading(false)
            }
        })

        return () => unsubscribe()
    }, [navigate])

    const handleLogout = async () => {
        await signOut(auth)
        navigate("/")
    }

    const handleAdminNameSave = async () => {
        try {
            const adminRef = doc(db, "users", user.uid)
            await setDoc(adminRef, { name: adminName }, { merge: true })
            alert("Admin name updated successfully!")
        } catch (err) {
            console.error("Error saving admin name:", err)
            alert("Error saving admin name. Check console for details.")
        }
    }

    if (loading) {
        return (
            <div className="profile-wrapper flex items-center justify-center">
                <p>Loading...</p>
            </div>
        )
    }

    return (
        <div className="profile-wrapper">
            <Navbar fixed={true} />

            <div className="profile-header">
                <h2>Admin Dashboard</h2>
                <p>Email: {user?.email}</p>

                <div className="admin-name-input">
                    <input
                        type="text"
                        placeholder="Enter admin name"
                        value={adminName}
                        onChange={(e) => setAdminName(e.target.value)}
                    />
                    <button onClick={handleAdminNameSave}>Save Name</button>
                </div>

                <p>Total Users Registered: {userCount}</p>

                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>

            {/* Add your contributors' blog review component here */}
        </div>
    )
}
