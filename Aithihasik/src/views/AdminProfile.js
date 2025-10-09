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
  const [loading, setLoading] = useState(true)
  const [adminName, setAdminName] = useState("")
  const [profilePhoto, setProfilePhoto] = useState(null)
  const [userCount, setUserCount] = useState(0)
  const [reviews, setReviews] = useState([])
  const [blogs, setBlogs] = useState([])
  const [reports, setReports] = useState([])
  const [avgRating, setAvgRating] = useState(0)

  const navigate = useNavigate()

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      if (!currentUser) return navigate("/")

      try {
        const userRef = doc(db, "users", currentUser.uid)
        const userSnap = await getDoc(userRef)
        const role = userSnap?.data()?.role
        if (!userSnap.exists() || role?.toLowerCase() !== "admin") {
          alert("Access denied. Admins only.")
          return navigate("/")
        }

        setUser(currentUser)
        setAdminName(userSnap.data().name || "")
        setProfilePhoto(userSnap.data().photoURL || null)

        const usersSnap = await getDocs(collection(db, "users"))
        setUserCount(usersSnap.size)

        const reviewsSnap = await getDocs(collection(db, "reviews"))
        const reviewsData = reviewsSnap.docs.map((d) => d.data())
        setReviews(reviewsData)
        if (reviewsData.length) {
          const avg = reviewsData.reduce((sum, r) => sum + (r.rating || 0), 0) / reviewsData.length
          setAvgRating(avg.toFixed(1))
        }

        await fetchPendingBlogs()
        const reportsSnap = await getDocs(collection(db, "reports"))
        setReports(reportsSnap.docs.map((d) => ({ id: d.id, ...d.data() })))
      } catch (err) {
        console.error("Error fetching admin data:", err)
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [navigate])

  const fetchPendingBlogs = async () => {
    const blogsQuery = query(collection(db, "blogs"), where("status", "==", "pending"))
    const blogsSnap = await getDocs(blogsQuery)
    setBlogs(blogsSnap.docs.map((d) => ({ id: d.id, ...d.data() })))
  }

  const handleLogout = async () => {
    await signOut(auth)
    navigate("/")
  }

  const handleAdminNameSave = async () => {
    if (!adminName) return
    try {
      const adminRef = doc(db, "users", user.uid)
      await setDoc(adminRef, { name: adminName }, { merge: true })
      alert("Admin name updated successfully!")
    } catch (err) {
      console.error("Error updating name:", err)
    }
  }

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0]
    if (!file || !user) return
    try {
      const photoRef = ref(storage, `profilePhotos/${user.uid}`)
      await uploadBytes(photoRef, file)
      const url = await getDownloadURL(photoRef)
      await setDoc(doc(db, "users", user.uid), { photoURL: url }, { merge: true })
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
    return <div className="admin-wrapper loading"><p>Loading...</p></div>
  }

  return (
    <div className="admin-wrapper">
      <Navbar fixed={true} />

      {/* Banner */}
      <div className="admin-banner">
        <img src={bannerImage} alt="banner" className="admin-banner-img" />
        <div className="admin-overlay">
          <div className="admin-left">
            <div className="admin-avatar-wrapper">
              {profilePhoto ? (
                <img src={profilePhoto} alt="profile" className="admin-avatar" />
              ) : (
                <div className="admin-avatar empty">+</div>
              )}
              <input type="file" id="photoUpload" hidden onChange={handlePhotoUpload} />
              <label htmlFor="photoUpload" className="admin-upload-btn">Change</label>
            </div>
            <div className="admin-details">
              <h2>{adminName || "Admin"}</h2>
              <span className="admin-role-badge">Administrator</span>
              <p>{user?.email}</p>
            </div>
          </div>
          <button className="admin-logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="admin-cards-grid">
        <div className="admin-card danger">
          <h3>{blogs.length}</h3>
          <p>Pending Blog Approvals</p>
        </div>
        <div className="admin-card dark">
          <h3>{userCount}</h3>
          <p>Total Users</p>
        </div>
        <div className="admin-card info">
          <h3>{avgRating}</h3>
          <p>Average Reviews ({reviews.length})</p>
        </div>
      </div>

      {/* Admin Name Input */}
      <div className="admin-name-input-wrapper">
        <input type="text" placeholder="Update admin name" value={adminName} onChange={(e) => setAdminName(e.target.value)} />
        <button onClick={handleAdminNameSave}>Save Name</button>
      </div>

      {/* Pending Blogs + Reports */}
      <div className="admin-sections-grid">
        {/* Blogs */}
        <div className="admin-section">
          <h3>Pending Blog Approvals</h3>
          {blogs.length === 0 && <p>No pending blogs.</p>}
          {blogs.map((blog) => (
            <div key={blog.id} className="admin-blog-card">
              <div>
                <h4>{blog.title}</h4>
                <p>By {blog.author} • {blog.date}</p>
              </div>
              <div className="admin-action-btns">
                <button className="approve-btn" onClick={() => handleBlogAction(blog.id, "approved")}>Approve</button>
                <button className="reject-btn" onClick={() => handleBlogAction(blog.id, "rejected")}>Reject</button>
              </div>
            </div>
          ))}
        </div>

        {/* Reports */}
        <div className="admin-section">
          <h3>User Reports</h3>
          {reports.length === 0 && <p>No reports found.</p>}
          {reports.map((report) => (
            <div key={report.id} className={`admin-report-card ${report.status}`}>
              <div>
                <h4>{report.type}</h4>
                <p>{report.desc}</p>
              </div>
              <div className="admin-report-meta">
                <span>{report.date}</span>
                <span className={`status ${report.status}`}>{report.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
