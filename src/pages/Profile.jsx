import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import "./Profile.css";

/**
 * Profile Page Component
 *
 * Demonstrates Event-Driven Programming:
 * - Form input events (onChange handlers)
 * - Form submission events (onSubmit handler)
 *
 * Demonstrates Virtual Identity:
 * - User profile management
 * - Profile customization
 */
const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    bio: user?.profile?.bio || "",
    favoriteColor: user?.profile?.favoriteColor || "#667eea",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      profile: {
        ...user.profile,
        ...formData,
      },
    });
    setIsEditing(false);
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>User Profile</h2>
        <div className="profile-info">
          <div className="profile-field">
            <label>Username</label>
            <div className="profile-value">{user.username}</div>
          </div>
          <div className="profile-field">
            <label>Email</label>
            <div className="profile-value">{user.email}</div>
          </div>
          <div className="profile-field">
            <label>Member Since</label>
            <div className="profile-value">
              {new Date(user.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="profile-section">
          <div className="profile-section-header">
            <h3>Profile Settings</h3>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="edit-button"
              >
                Edit
              </button>
            )}
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-group">
                <label htmlFor="bio">Bio</label>
                <textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us about yourself..."
                />
              </div>
              <div className="form-group">
                <label htmlFor="favoriteColor">Favorite Color</label>
                <input
                  type="color"
                  id="favoriteColor"
                  name="favoriteColor"
                  value={formData.favoriteColor}
                  onChange={handleChange}
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="save-button">
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setFormData({
                      bio: user?.profile?.bio || "",
                      favoriteColor: user?.profile?.favoriteColor || "#667eea",
                    });
                  }}
                  className="cancel-button"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-display">
              <div className="profile-field">
                <label>Bio</label>
                <div className="profile-value">
                  {user.profile?.bio || "No bio set"}
                </div>
              </div>
              <div className="profile-field">
                <label>Favorite Color</label>
                <div className="profile-value">
                  <span
                    className="color-preview"
                    style={{ backgroundColor: user.profile?.favoriteColor }}
                  />
                  {user.profile?.favoriteColor}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
