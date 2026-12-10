
import React, { useState } from "react";
import "../styles/StudentProfile.css";

const initialProfile = {
  name: "Tushar Sahu",
  course: "Master of Business Administration (MBA)",
  projectType: "Minor Project",
  projectTitle:
    "A Study on Consumer Buying Behaviour and Brand Loyalty Towards Amul Products",
  institution: "",
  university: "",
  specialization: "Marketing",
  academicYear: "2026",
  guide: "",
};

function StudentProfile() {
  const [profile, setProfile] = useState(() => {
    try {
      const savedProfile = JSON.parse(
        localStorage.getItem("amulStudentProfile") || "{}"
      );

      return {
        ...initialProfile,
        ...savedProfile,
      };
    } catch {
      return initialProfile;
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const saveProfile = () => {
    localStorage.setItem(
      "amulStudentProfile",
      JSON.stringify(profile)
    );

    alert("Student profile saved successfully!");
  };

  return (
    <div className="research-page">
      <div className="research-heading">
        <span>STUDENT INFORMATION</span>
        <h1>Student Profile</h1>
        <p>Academic and project information.</p>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">TS</div>
        <h2>{profile.name}</h2>
        <p>{profile.course} | {profile.specialization}</p>
        <span>
          {profile.projectType} · {profile.academicYear}
        </span>
      </div>

      <div className="research-panel">
        <h3>Academic Details</h3>

        <div className="profile-form">
          {Object.entries({
            name: "Student Name",
            course: "Course",
            projectType: "Project Type",
            institution: "College / Institution",
            university: "University",
            specialization: "Specialization",
            academicYear: "Academic Year",
            guide: "Project Guide",
          }).map(([key, label]) => (
            <label key={key}>
              {label}
              <input
                name={key}
                value={profile[key]}
                onChange={handleChange}
                placeholder={`Enter ${label}`}
              />
            </label>
          ))}
        </div>

        <label className="project-label">
          Project Title
          <textarea
            name="projectTitle"
            value={profile.projectTitle}
            onChange={handleChange}
            rows={3}
          />
        </label>

        <button
          className="research-button"
          onClick={saveProfile}
        >
          Save Student Profile
        </button>
      </div>
    </div>
  );
}

export default StudentProfile;
