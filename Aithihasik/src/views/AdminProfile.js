import React, { useState, useEffect } from "react"
import { auth, db, storage } from "../firebase"
import {
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where
} from "firebase/firestore"
import { ref, uploadBytes, getDownloadURL } from "firebase/storage"
import { signOut } from "firebase/auth"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/navbar"
import "./AdminProfile.css"
import bannerImage from "../images/Admin.jpeg"

export default function AdminProfile() {
  const [user, setUser] = useState(null)
  const [userCount, setUserCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [adminName, setAdminName] = useState("")
  const [profilePhoto, setProfilePhoto] = useState(null)
  const [reviews, setReviews] = useState([])
  const [blogs, setBlogs] = useState([])
  const [reports, setReports] = useState([])
  const [avgRating, setAvgRating] = useState(0)

  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (u) => {
      if (!u) return navigate("/")

      try {
        const adminRef = doc(db, "users", u.uid)
        const adminSnap = await getDoc(adminRef)

        if (!adminSnap.exists() || adminSnap.data().role !== "Admin") {
          alert("Access denied. You are not Admin.")
          return navigate("/")
        }

        setUser(u)
        setAdminName(adminSnap.data().name || "")
        setProfilePhoto(adminSnap.data().photoURL || null)

        // Users count
        const usersSnapshot = await getDocs(collection(db, "users"))
        setUserCount(usersSnapshot.size)

        // Reviews
        const reviewsSnap = await getDocs(collection(db, "reviews"))
        const reviewsData = reviewsSnap.docs.map((d) => d.data())
        setReviews(reviewsData)

        if (reviewsData.length > 0) {
          const avg =
            reviewsData.reduce((sum, r) => sum + (r.rating || 0), 0) /
            reviewsData.length
          setAvgRating(avg.toFixed(1))
        }

        // Blogs pending
        await fetchPendingBlogs()

        // Reports
        const reportsSnap = await getDocs(collection(db, "reports"))
        setReports(reportsSnap.docs.map((d) => ({ id: d.id, ...d.data() })))
      } catch (err) {
        console.error("Firestore fetch error:", err)
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [navigate])

  const fetchPendingBlogs = async () => {
    const blogsQuery = query(
      collection(db, "blogs"),
      where("status", "==", "pending")
    )
    const blogsSnap = await getDocs(blogsQuery)
    setBlogs(blogsSnap.docs.map((d) => ({ id: d.id, ...d.data() })))
  }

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
    }
  }

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0]
    if (!file || !user) return

    try {
      const photoRef = ref(storage, `profilePhotos/${user.uid}`)
      await uploadBytes(photoRef, file)
      const url = await getDownloadURL(photoRef)

      await setDoc(
        doc(db, "users", user.uid),
        { photoURL: url },
        { merge: true }
      )

      setProfilePhoto(url)
    } catch (err) {
      console.error("Error uploading photo:", err)
    }
  }

  const handleBlogAction = async (id, action) => {
    try {
      const blogRef = doc(db, "blogs", id)
      await updateDoc(blogRef, { status: action })
      await fetchPendingBlogs()
    } catch (err) {
      console.error("Error updating blog:", err)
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

      {/* Banner */}
      <div className="profile-banner">
        <img src={bannerImage} alt="banner" className="banner-img" />
        <div className="profile-overlay">
          <div className="profile-left">
            <div className="avatar-wrapper">
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt="profile"
                  className="profile-avatar"
                />
              ) : (
                <div className="profile-avatar empty">+</div>
              )}
              <input
                type="file"
                id="photoUpload"
                hidden
                onChange={handlePhotoUpload}
              />
              <label htmlFor="photoUpload" className="upload-btn">
                Change
              </label>
            </div>
            <div className="admin-details">
              <h2>{adminName || "Admin"}</h2>
              <span className="role-badge">Administrator</span>
              <p>{user?.email}</p>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Rating */}
      <div className="rating-section">
        <div className="stars">⭐⭐⭐⭐⭐</div>
        <h3>{avgRating}</h3>
        <p>{reviews.length} reviews</p>
      </div>

      {/* Admin Name Input */}
      <div className="admin-name-input">
        <input
          type="text"
          placeholder="Enter admin name"
          value={adminName}
          onChange={(e) => setAdminName(e.target.value)}
        />
        <button onClick={handleAdminNameSave}>Save Name</button>
      </div>

      {/* Dashboard Cards */}
      <div className="cards-grid">
        <div className="card danger">
          <h3>{blogs.length}</h3>
          <p>Pending Blog Approvals</p>
        </div>
        <div className="card dark">
          <h3>Platform Analytics</h3>
          <p>View detailed reports</p>
        </div>
        <div className="card info">
          <h3>{userCount}</h3>
          <p>User Management</p>
        </div>
      </div>

      {/* Pending Blogs + Reports Side by Side */}
      <div className="sections-grid">
        {/* Blogs */}
        <div className="section">
          <h3>Pending Blog Approvals</h3>
          {blogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              <div>
                <h4>{blog.title}</h4>
                <p>
                  By {blog.author} • {blog.date}
                </p>
              </div>
              <div>
                <button
                  className="approve"
                  onClick={() => handleBlogAction(blog.id, "approved")}
                >
                  Approve
                </button>
                <button
                  className="reject"
                  onClick={() => handleBlogAction(blog.id, "rejected")}
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Reports */}
        <div className="section">
          <h3>User Reports</h3>
          {reports.map((report) => (
            <div key={report.id} className={`report-card ${report.status}`}>
              <div>
                <h4>{report.type}</h4>
                <p>{report.desc}</p>
              </div>
              <div>
                <span>{report.date}</span>
                <span className={`status ${report.status}`}>
                  {report.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
