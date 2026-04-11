import React, { useState } from "react";

function CreateCourse() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [courses, setCourses] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert("Please enter a course title");
      return;
    }

    if (editingId) {
      // Update existing course
      setCourses(courses.map(course => 
        course.id === editingId 
          ? { ...course, title, description } 
          : course
      ));
      setEditingId(null);
      alert(`Course Updated: ${title}`);
    } else {
      // Create new course
      const newCourse = {
        id: Date.now(),
        title,
        description
      };
      setCourses([...courses, newCourse]);
      alert(`Course Created: ${title}`);
    }
    
    setTitle("");
    setDescription("");
  };

  const handleEdit = (course) => {
    setTitle(course.title);
    setDescription(course.description);
    setEditingId(course.id);
  };

  const handleRemove = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      setCourses(courses.filter(course => course.id !== id));
      alert("Course deleted successfully");
    }
  };

  const handleCancel = () => {
    setTitle("");
    setDescription("");
    setEditingId(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{editingId ? "Edit Course" : "Create Course"}</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "30px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <input 
          type="text" 
          placeholder="Course Title" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "8px", fontSize: "14px" }}
        />
        <textarea 
          placeholder="Course Description" 
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: "8px", fontSize: "14px", minHeight: "100px" }}
        />
        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit" style={{ padding: "10px 20px", cursor: "pointer" }}>
            {editingId ? "Update" : "Publish"}
          </button>
          {editingId && (
            <button type="button" onClick={handleCancel} style={{ padding: "10px 20px", cursor: "pointer" }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <h3>Courses List ({courses.length})</h3>
      {courses.length === 0 ? (
        <p>No courses created yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {courses.map((course) => (
            <div 
              key={course.id} 
              style={{ 
                border: "1px solid #ddd", 
                padding: "15px", 
                borderRadius: "5px",
                backgroundColor: editingId === course.id ? "#f0f0f0" : "#fff"
              }}
            >
              <h4>{course.title}</h4>
              <p>{course.description}</p>
              <div style={{ display: "flex", gap: "10px" }}>
                <button 
                  onClick={() => handleEdit(course)}
                  style={{ padding: "8px 15px", cursor: "pointer", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px" }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleRemove(course.id)}
                  style={{ padding: "8px 15px", cursor: "pointer", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "4px" }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CreateCourse;
