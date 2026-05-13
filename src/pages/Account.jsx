import React, { useState, useEffect } from "react";
import "../styles/Account.css";

import {
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  BookOpen,
  Heart,
  Settings,
  LogOut,
  Save,
  Camera,
  FileText,
} from "lucide-react";

export default function Account() {

  const [activeSection, setActiveSection] = useState("profile");

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    college: "",
    course: "",
    bio: "",
    skills: "",
    image: "",
  });

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("userProfile"));

    if (savedData) {
      setUserData(savedData);
    }
  }, []);

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setUserData({
          ...userData,
          image: reader.result,
        });
      };

      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    localStorage.setItem(
      "userProfile",
      JSON.stringify(userData)
    );

    alert("Profile Updated Successfully");
  };

  return (
    <div className="account-page">

      {/* SIDEBAR */}
      <div className="account-sidebar">

        <div className="sidebar-profile">

          <div className="profile-image-box">

            {userData.image ? (
              <img src={userData.image} alt="profile" />
            ) : (
              <div className="default-image">
                <User size={40} />
              </div>
            )}

            <label className="camera-btn">
              <Camera size={16} />

              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImage}
              />
            </label>

          </div>

          <h3>{userData.name || "Arfa Naaz"}</h3>
          <p>{userData.email || "example@gmail.com"}</p>
        </div>

        {/* MENU */}
        <div className="sidebar-menu">

          <div
            className={`menu-item ${activeSection === "profile" ? "active" : ""}`}
            onClick={() => setActiveSection("profile")}
          >
            <User size={18} />
            <span>My Profile</span>
          </div>

          <div
            className={`menu-item ${activeSection === "applications" ? "active" : ""}`}
            onClick={() => setActiveSection("applications")}
          >
            <BookOpen size={18} />
            <span>Applications</span>
          </div>

          <div
            className={`menu-item ${activeSection === "saved" ? "active" : ""}`}
            onClick={() => setActiveSection("saved")}
          >
            <GraduationCap size={18} />
            <span>Saved Colleges</span>
          </div>

          <div
            className={`menu-item ${activeSection === "wishlist" ? "active" : ""}`}
            onClick={() => setActiveSection("wishlist")}
          >
            <Heart size={18} />
            <span>Wishlist</span>
          </div>

          <div
            className={`menu-item ${activeSection === "settings" ? "active" : ""}`}
            onClick={() => setActiveSection("settings")}
          >
            <Settings size={18} />
            <span>Settings</span>
          </div>

          <div
            className="menu-item logout"
            onClick={() => {
              localStorage.clear();
              alert("Logged Out");
              window.location.href = "/";
            }}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </div>

        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="account-content">

        {/* PROFILE */}
        {activeSection === "profile" && (
          <>
            <div className="content-header">
              <h2>Account Settings</h2>
              <p>Manage your profile information</p>
            </div>

            <div className="account-form">

              <div className="form-grid">

                <div className="input-box">
                  <label>Full Name</label>

                  <div className="input-field">
                    <User size={18} />

                    <input
                      type="text"
                      name="name"
                      value={userData.name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                    />
                  </div>
                </div>

                <div className="input-box">
                  <label>Email</label>

                  <div className="input-field">
                    <Mail size={18} />

                    <input
                      type="email"
                      name="email"
                      value={userData.email}
                      onChange={handleChange}
                      placeholder="Enter email"
                    />
                  </div>
                </div>

                <div className="input-box">
                  <label>Phone</label>

                  <div className="input-field">
                    <Phone size={18} />

                    <input
                      type="text"
                      name="phone"
                      value={userData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                    />
                  </div>
                </div>

                <div className="input-box">
                  <label>City</label>

                  <div className="input-field">
                    <MapPin size={18} />

                    <input
                      type="text"
                      name="city"
                      value={userData.city}
                      onChange={handleChange}
                      placeholder="Enter city"
                    />
                  </div>
                </div>

                <div className="input-box">
                  <label>College</label>

                  <div className="input-field">
                    <GraduationCap size={18} />

                    <input
                      type="text"
                      name="college"
                      value={userData.college}
                      onChange={handleChange}
                      placeholder="Enter college"
                    />
                  </div>
                </div>

                <div className="input-box">
                  <label>Course</label>

                  <div className="input-field">
                    <BookOpen size={18} />

                    <input
                      type="text"
                      name="course"
                      value={userData.course}
                      onChange={handleChange}
                      placeholder="Enter course"
                    />
                  </div>
                </div>

              </div>

              <div className="textarea-box">
                <label>Bio</label>

                <textarea
                  name="bio"
                  value={userData.bio}
                  onChange={handleChange}
                  placeholder="Write about yourself..."
                />
              </div>

              <div className="textarea-box">
                <label>Skills</label>

                <textarea
                  name="skills"
                  value={userData.skills}
                  onChange={handleChange}
                  placeholder="HTML, CSS, React..."
                />
              </div>

              <button
                className="save-btn"
                onClick={handleSave}
              >
                <Save size={18} />
                Save Changes
              </button>

            </div>
          </>
        )}

        {/* APPLICATIONS */}
        {activeSection === "applications" && (
          <div className="section-box">
            <h2>Applications</h2>

            <div className="card-box">
              <FileText size={24} />
              <div>
                <h3>B.Tech Application</h3>
                <p>Application Submitted Successfully</p>
              </div>
            </div>

            <div className="card-box">
              <FileText size={24} />
              <div>
                <h3>MBA Admission</h3>
                <p>Pending Review</p>
              </div>
            </div>
          </div>
        )}

        {/* SAVED */}
        {activeSection === "saved" && (
          <div className="section-box">
            <h2>Saved Colleges</h2>

            <div className="card-box">
              <GraduationCap size={24} />
              <div>
                <h3>IIT Delhi</h3>
                <p>Engineering College</p>
              </div>
            </div>

            <div className="card-box">
              <GraduationCap size={24} />
              <div>
                <h3>IIM Ahmedabad</h3>
                <p>MBA College</p>
              </div>
            </div>
          </div>
        )}

        {/* WISHLIST */}
        {activeSection === "wishlist" && (
          <div className="section-box">
            <h2>Wishlist</h2>

            <div className="card-box">
              <Heart size={24} />
              <div>
                <h3>Web Development Course</h3>
                <p>Skill Hub Online</p>
              </div>
            </div>

            <div className="card-box">
              <Heart size={24} />
              <div>
                <h3>Data Science Program</h3>
                <p>Online Certification</p>
              </div>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {activeSection === "settings" && (
          <div className="section-box">
            <h2>Settings</h2>

            <div className="settings-item">
              <span>Email Notifications</span>
              <input type="checkbox" defaultChecked />
            </div>

            <div className="settings-item">
              <span>SMS Alerts</span>
              <input type="checkbox" />
            </div>

            <div className="settings-item">
              <span>Dark Mode</span>
              <input type="checkbox" />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}