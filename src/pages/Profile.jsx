import { useState } from "react";
import "./Profile.css";

function Profile() {

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Abhinaya",
    email: "abhinaya@gmail.com",
    phone: "+91 98765 43210",
    address: "Madurai, Tamil Nadu"
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <div className="profile-page">

      {/* Header */}
      <div className="profile-header">
        <h1>My Profile</h1>
        <p>Manage your account and shopping details</p>
      </div>

      <div className="profile-container">

        {/* Profile Card */}
        <div className="profile-card">

          <div className="profile-icon">
            👤
          </div>

          {isEditing ? (
            <input
              className="profile-name-input"
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
            />
          ) : (
            <h2>{profile.name}</h2>
          )}

          {isEditing ? (
            <input
              className="profile-input"
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
            />
          ) : (
            <p className="profile-email">{profile.email}</p>
          )}

          {isEditing ? (
            <button className="edit-btn" onClick={handleSave}>
              ✓ Save Changes
            </button>
          ) : (
            <button
              className="edit-btn"
              onClick={() => setIsEditing(true)}
            >
              ✏️ Edit Profile
            </button>
          )}

        </div>


        {/* Personal Details */}
        <div className="details-card">

          <h2>Personal Details</h2>

          <div className="detail-row">
            <span>📞 Phone</span>

            {isEditing ? (
              <input
                className="detail-input"
                type="text"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
              />
            ) : (
              <strong>{profile.phone}</strong>
            )}
          </div>


          <div className="detail-row">
            <span>📍 Address</span>

            {isEditing ? (
              <input
                className="detail-input"
                type="text"
                name="address"
                value={profile.address}
                onChange={handleChange}
              />
            ) : (
              <strong>{profile.address}</strong>
            )}
          </div>


          <div className="detail-row">
            <span>📧 Email</span>

            <strong>{profile.email}</strong>
          </div>

        </div>


        {/* Orders / Wishlist / Cart */}
        <div className="profile-options">

          <div className="option-card">
            <span>📦</span>
            <div>
              <h3>My Orders</h3>
              <p>View your previous orders</p>
            </div>
          </div>

          <div className="option-card">
            <span>❤️</span>
            <div>
              <h3>Wishlist</h3>
              <p>Products you saved</p>
            </div>
          </div>

          <div className="option-card">
            <span>🛒</span>
            <div>
              <h3>My Cart</h3>
              <p>View items in your cart</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;