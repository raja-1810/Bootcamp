import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GlobalContext } from "../context/Globalstorage";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Allcourse = () => {
  const { role } = useContext(GlobalContext);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/v1/courses");
      const data = await res.json();
      if (data.success) {
        setCourses(data.data || []);
      } else {
        toast.error(data.error || "Failed to fetch courses!");
      }
    } catch (err) {
      console.error("Error fetching courses:", err);
      toast.error("Failed to fetch courses!");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/v1/courses/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Course deleted successfully!");
        fetchCourses();
      } else {
        toast.error(data.error || "Failed to delete course");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    }
  };

  if (loading) return <p className="loading">Loading courses...</p>;

  return (
    <div className="all-courses-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <h1 className="page-title">All Courses</h1>

      {courses.length > 0 ? (
        <div className="courses-grid">
          {courses.map((course) => (
            <div key={course._id} className="course-card">
              {course.image && (
                <img src={course.image} alt={course.title} className="course-img" />
              )}
              <div className="course-info">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">{course.description}</p>
                <p><strong>Duration:</strong> {course.duration}</p>
                <p><strong>Price:</strong> ₹{course.price}</p>
                <p><strong>Skill Level:</strong> {course.minimumSkill}</p>
                <p><strong>Bootcamp:</strong> {course.bootcamp?.name || "N/A"}</p>
              </div>

              {role === "publisher" && (
                <div className="course-actions">
                  <Link to={`/editcourse/${course._id}`}>
                    <button className="btnn edit-btn">Edit</button>
                  </Link>
                  <button
                    className="btnn delete-btn"
                    onClick={() => handleDelete(course._id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="no-courses">No courses available</p>
      )}
    </div>
  );
};

export default Allcourse;
