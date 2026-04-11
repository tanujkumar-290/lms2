import React, { useState } from "react";

function Student() {
  const [enrolled, setEnrolled] = useState([]);
  const [updatingCourse, setUpdatingCourse] = useState(null);
  const [courseProgress, setCourseProgress] = useState({});
  const courses = ["React Basics", "Python Fundamentals", "CSS Styling"];

  const enroll = (course) => {
    if (!enrolled.includes(course)) {
      setEnrolled([...enrolled, course]);
      setCourseProgress({ ...courseProgress, [course]: 0 });
      alert(`Enrolled in ${course}!`);
    }
  };

  const removeCourse = (course) => {
    if (window.confirm(`Are you sure you want to unenroll from ${course}?`)) {
      setEnrolled(enrolled.filter(c => c !== course));
      const { [course]: removed, ...rest } = courseProgress;
      setCourseProgress(rest);
      alert(`Unenrolled from ${course}`);
    }
  };

  const updateCourseProgress = (course, progress) => {
    if (progress >= 0 && progress <= 100) {
      setCourseProgress({ ...courseProgress, [course]: progress });
      alert(`${course} progress updated to ${progress}%`);
      setUpdatingCourse(null);
    } else {
      alert("Progress must be between 0 and 100");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Dashboard</h2>

      <div style={{ marginBottom: "30px" }}>
        <h3>Available Courses</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {courses.map(c => (
            <div 
              key={c} 
              style={{ 
                border: "1px solid #ddd", 
                padding: "12px", 
                borderRadius: "5px", 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                backgroundColor: enrolled.includes(c) ? "#e8f5e9" : "#fff"
              }}
            >
              <span>{c}</span>
              <button 
                onClick={() => enroll(c)}
                disabled={enrolled.includes(c)}
                style={{ 
                  padding: "8px 15px", 
                  cursor: enrolled.includes(c) ? "not-allowed" : "pointer",
                  backgroundColor: enrolled.includes(c) ? "#ccc" : "#2196F3",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  opacity: enrolled.includes(c) ? 0.6 : 1
                }}
              >
                {enrolled.includes(c) ? "Enrolled" : "Enroll"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3>Enrolled Courses ({enrolled.length})</h3>
        {enrolled.length === 0 ? (
          <p>No courses enrolled yet.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            {enrolled.map(c => (
              <div 
                key={c} 
                style={{ 
                  border: "2px solid #4CAF50", 
                  padding: "15px", 
                  borderRadius: "5px",
                  backgroundColor: "#f9f9f9"
                }}
              >
                <div style={{ marginBottom: "10px" }}>
                  <h4 style={{ margin: "0 0 8px 0" }}>{c}</h4>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                    <span>Progress: <strong>{courseProgress[c] || 0}%</strong></span>
                    <div style={{ width: "150px", height: "8px", backgroundColor: "#e0e0e0", borderRadius: "4px" }}>
                      <div 
                        style={{ 
                          width: `${courseProgress[c] || 0}%`, 
                          height: "100%", 
                          backgroundColor: "#4CAF50", 
                          borderRadius: "4px",
                          transition: "width 0.3s"
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {updatingCourse === c ? (
                    <>
                      <input 
                        type="number" 
                        min="0" 
                        max="100" 
                        placeholder="Enter progress %"
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            updateCourseProgress(c, parseInt(e.target.value));
                          }
                        }}
                        style={{ padding: "8px", flex: "1", minWidth: "120px" }}
                      />
                      <button 
                        onClick={(e) => {
                          const input = e.target.parentElement.querySelector("input");
                          updateCourseProgress(c, parseInt(input.value));
                        }}
                        style={{ padding: "8px 15px", cursor: "pointer", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px" }}
                      >
                        Save
                      </button>
                      <button 
                        onClick={() => setUpdatingCourse(null)}
                        style={{ padding: "8px 15px", cursor: "pointer", backgroundColor: "#999", color: "white", border: "none", borderRadius: "4px" }}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button 
                        onClick={() => setUpdatingCourse(c)}
                        style={{ padding: "8px 15px", cursor: "pointer", backgroundColor: "#FF9800", color: "white", border: "none", borderRadius: "4px" }}
                      >
                        Update Progress
                      </button>
                      <button 
                        onClick={() => removeCourse(c)}
                        style={{ padding: "8px 15px", cursor: "pointer", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "4px" }}
                      >
                        Remove
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Student;
