import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EditCourse = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formm, setformm] = useState({
    title: "",
    description: "",
    duration: "",
    price: "",
    image: "",
    level: "beginner",
    scholarship: "no",
    bootcamp: "",
  });

  const [bootcamps, setBootcamps] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch bootcamps
  useEffect(() => {
    const fetchBootcamps = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/v1/bootcamps");
        const data = await res.json();
        if (data.success) setBootcamps(data.data || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch bootcamps!");
      }
    };
    fetchBootcamps();
  }, []);

  // Fetch course details
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/v1/courses/${id}`);
        const data = await res.json();

        if (res.ok) {
          // Handle bootcamp being an object or string
          const bootcampId =
            data.data.bootcamp && typeof data.data.bootcamp === "object"
              ? data.data.bootcamp._id
              : data.data.bootcamp || "";

          setformm({
            title: data.data.title || "",
            description: data.data.description || "",
            duration: data.data.duration || "",
            price: data.data.price || "",
            image: data.data.image || "",
            level: data.data.minimumSkill || "beginner",
            scholarship: data.data.scholarshipAvailable ? "yes" : "no",
            bootcamp: bootcampId,
          });
          console.log(data.data.title);
        } else {
          toast.error(data.error || "Failed to load course");
        }
      } catch (err) {
        console.error(err);
        toast.error("Something went wrong!");
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [id]);

  const handleChange = (e) => {
    setformm({ ...formm, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formm.bootcamp) {
      toast.error("Please select a bootcamp!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/v1/courses/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: formm.title,
          description: formm.description,
          duration: formm.duration,
          price: formm.price,
          image: formm.image,
          minimumSkill: formm.level,
          scholarshipAvailable: formm.scholarship === "yes",
          bootcamp: formm.bootcamp,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Course updated successfully!");
        setTimeout(() => navigate("/allcourses"), 1500);
      } else {
        toast.error(data.error || "Failed to update course");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    }
  };

  if (loading) return <p className="loading">Loading course data...</p>;
  console.log(formm.title);
  
  return (
    <div className="course-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <form className="course-form" onSubmit={handleSubmit}>
        <h2>Edit Course</h2>

        <input
          type="text"
          placeholder="Enter Title"
          name="title"
          value={formm.title}
          onChange={handleChange}
          required
        />

        <textarea
          placeholder="Enter Description"
          name="description"
          rows="4"
          value={formm.description}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          placeholder="Enter Duration"
          name="duration"
          value={formm.duration}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          placeholder="Enter Price"
          name="price"
          value={formm.price}
          onChange={handleChange}
          required
        />

        <input
          type="url"
          placeholder="Enter Image URL"
          name="image"
          value={formm.image}
          onChange={handleChange}
        />

        <select name="level" value={formm.level} onChange={handleChange}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>

        <select
          name="bootcamp"
          value={formm.bootcamp}
          onChange={handleChange}
          required
        >
          <option value="">Select Bootcamp</option>
          {bootcamps.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="scholarship"
              value="yes"
              checked={formm.scholarship === "yes"}
              onChange={handleChange}
            />
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="scholarship"
              value="no"
              checked={formm.scholarship === "no"}
              onChange={handleChange}
            />
            No
          </label>
        </div>

        <button type="submit" className="btn">
          Update Course
        </button>
      </form>
    </div>
  );
};

export default EditCourse;
