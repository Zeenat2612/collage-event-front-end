import React, { useState, useEffect } from 'react';
import {
  User,
  Mail,
  Phone,
  BookOpen,
  Award,
  Calendar,
  CheckCircle,
  Edit3,
  Save,
  Shield,
  Ticket,
  GraduationCap,
  X,
  Lock
} from 'lucide-react';

export default function UserProfile({
  currentUser,
  userBookings,
  bookmarkedEvents,
  onUpdateUser
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Helper to resolve user values from currentUser or established defaults
  const getInitialProfile = (user) => ({
    name: user?.name || 'Zeenat',
    email: user?.email || 'zeenat@college.edu',
    phone: user?.phone || '+91 98765 43210',
    studentId: user?.studentId || 'CS-2023-8942',
    department: user?.department || 'Computer Science & Engineering',
    yearSemester: user?.yearSemester || '3rd Year (6th Sem)',
    bio: user?.bio || 'Computer Science student passionate about AI, web technologies, and organizing campus technical fests.'
  });

  // Keep saved state snapshot to restore on Cancel Edit
  const [savedData, setSavedData] = useState(() => getInitialProfile(currentUser));
  const [formData, setFormData] = useState(() => getInitialProfile(currentUser));

  // Sync if currentUser updates from auth or parent component
  useEffect(() => {
    if (currentUser) {
      const updated = getInitialProfile(currentUser);
      setSavedData(updated);
      setFormData(updated);
    }
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleStartEdit = () => {
    setIsEditing(true);
  };

  // Revert all edits and restore previous saved state
  const handleCancelEdit = () => {
    setFormData({ ...savedData });
    setIsEditing(false);
  };

  // Commit changes, update parent state / localStorage, and exit edit mode
  const handleSave = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setSavedData({ ...formData });
    if (onUpdateUser) {
      onUpdateUser({ ...currentUser, ...formData });
    }
    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="user-dashboard-view">
      {/* Banner */}
      <section className="welcome-banner">
        <div>
          <h2 className="welcome-title">Student Profile</h2>
          <p className="welcome-subtitle">
            Manage your personal profile, department credentials, and view your event attendance records.
          </p>
        </div>
      </section>

      {/* Profile Overview Card */}
      <div
        className="card-widget"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.75rem',
          padding: '1.75rem',
          marginBottom: '1.75rem',
          flexWrap: 'wrap'
        }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #a855f7, #6366f1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontSize: '2rem',
            fontWeight: 700,
            boxShadow: '0 4px 14px rgba(168, 85, 247, 0.35)',
            flexShrink: 0
          }}
        >
          {formData.name.charAt(0).toUpperCase()}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {formData.name}
            </h3>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                background: 'var(--primary-light)',
                color: 'var(--primary)',
                padding: '2px 8px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--primary-border)'
              }}
            >
              Verified Student
            </span>
            {isEditing && (
              <span className="profile-editing-indicator">
                <Edit3 size={12} /> Editing Mode
              </span>
            )}
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            {formData.department} &bull; {formData.yearSemester}
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Mail size={14} /> {formData.email}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <GraduationCap size={14} /> ID: {formData.studentId}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Phone size={14} /> {formData.phone}
            </span>
          </div>
        </div>

        {!isEditing ? (
          <button
            type="button"
            className="btn-outline"
            onClick={handleStartEdit}
            style={{ alignSelf: 'flex-start' }}
            id="overview-edit-profile-btn"
          >
            <Edit3 size={15} /> Edit Profile
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap', alignSelf: 'flex-start' }}>
            <button
              type="button"
              className="btn-outline"
              onClick={handleCancelEdit}
              id="overview-cancel-edit-btn"
            >
              <X size={15} /> Cancel Edit
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={handleSave}
              id="overview-save-changes-btn"
            >
              <Save size={15} /> Save Changes
            </button>
          </div>
        )}
      </div>

      {savedSuccess && (
        <div
          style={{
            background: 'var(--emerald-light)',
            border: '1px solid var(--emerald-border)',
            color: 'var(--emerald)',
            padding: '0.75rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.9rem',
            fontWeight: 600
          }}
        >
          <CheckCircle size={18} /> Profile details updated successfully!
        </div>
      )}

      {/* KPI Stats */}
      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-icon-wrapper">
            <Ticket size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{userBookings.length}</span>
            <span className="stat-title">Registrations</span>
          </div>
        </div>

        <div className="stat-card green">
          <div className="stat-icon-wrapper">
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">5</span>
            <span className="stat-title">Events Attended</span>
          </div>
        </div>

        <div className="stat-card purple">
          <div className="stat-icon-wrapper">
            <Award size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">3</span>
            <span className="stat-title">Certificates</span>
          </div>
        </div>

        <div className="stat-card amber">
          <div className="stat-icon-wrapper">
            <Calendar size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{bookmarkedEvents.length}</span>
            <span className="stat-title">Bookmarked</span>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="user-dashboard-layout">
        {/* Left Column: Form Details */}
        <div className="card-widget">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 className="section-title" style={{ fontSize: '1.05rem', margin: 0 }}>
              Personal & Academic Information
            </h3>
            {isEditing ? (
              <span style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600 }}>
                Editable Mode Active &bull; Modify fields below
              </span>
            ) : (
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                Click "Edit Profile" above to edit details
              </span>
            )}
          </div>

          <form onSubmit={handleSave}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="profile-name-input"
                  className={`profile-form-input ${isEditing ? 'editable-active' : ''}`}
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                  readOnly={!isEditing}
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, flexWrap: 'wrap' }}>
                  <span>Email Address</span>
                  <span className="profile-readonly-badge">
                    <Lock size={10} /> Read Only &bull; Account Identity
                  </span>
                </label>
                <input
                  type="email"
                  name="email"
                  id="profile-email-input"
                  className="profile-form-input readonly-field"
                  value={formData.email}
                  disabled
                  readOnly
                  title="Email is your primary account identifier and cannot be edited."
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
                  Student Roll / ID
                </label>
                <input
                  type="text"
                  name="studentId"
                  id="profile-student-id-input"
                  className={`profile-form-input ${isEditing ? 'editable-active' : ''}`}
                  value={formData.studentId}
                  onChange={handleChange}
                  disabled={!isEditing}
                  readOnly={!isEditing}
                  placeholder="Enter student ID"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  id="profile-phone-input"
                  className={`profile-form-input ${isEditing ? 'editable-active' : ''}`}
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  readOnly={!isEditing}
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
                  Department
                </label>
                <input
                  type="text"
                  name="department"
                  id="profile-department-input"
                  className={`profile-form-input ${isEditing ? 'editable-active' : ''}`}
                  value={formData.department}
                  onChange={handleChange}
                  disabled={!isEditing}
                  readOnly={!isEditing}
                  placeholder="Enter department"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
                  Semester / Batch
                </label>
                <input
                  type="text"
                  name="yearSemester"
                  id="profile-year-semester-input"
                  className={`profile-form-input ${isEditing ? 'editable-active' : ''}`}
                  value={formData.yearSemester}
                  onChange={handleChange}
                  disabled={!isEditing}
                  readOnly={!isEditing}
                  placeholder="Enter semester/batch"
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
                Bio & Interests
              </label>
              <textarea
                name="bio"
                id="profile-bio-input"
                rows={3}
                className={`profile-form-textarea ${isEditing ? 'editable-active' : ''}`}
                value={formData.bio}
                onChange={handleChange}
                disabled={!isEditing}
                readOnly={!isEditing}
                placeholder="Tell us about yourself and campus activities..."
              />
            </div>

            {isEditing && (
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={handleCancelEdit}
                  id="form-cancel-edit-btn"
                >
                  <X size={15} /> Cancel Edit
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  id="form-save-changes-btn"
                >
                  <Save size={15} /> Save Changes
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Right Column: Achievements & Activities */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Certificates Card */}
          <div className="card-widget">
            <h3 className="section-title" style={{ fontSize: '1rem', marginBottom: '1rem' }}>
              Certificates & Honors
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem',
                  background: 'var(--bg-surface-hover)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)'
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--amber-light)',
                    color: 'var(--amber)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Award size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Annual Hackathon 2024
                  </div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                    Winner &bull; Best Innovation Award
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem',
                  background: 'var(--bg-surface-hover)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-light)'
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--primary-light)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Award size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    Web Development Bootcamp
                  </div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                    Certificate of Completion
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Club Memberships */}
          <div className="card-widget">
            <h3 className="section-title" style={{ fontSize: '1rem', marginBottom: '1rem' }}>
              Campus Club Memberships
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Developer Student Club</span>
                <span className="badge blue" style={{ marginBottom: 0 }}>Active Core</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Robotics & AI Society</span>
                <span className="badge emerald" style={{ marginBottom: 0 }}>Member</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Cultural Event Team</span>
                <span className="badge purple" style={{ marginBottom: 0 }}>Volunteer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
