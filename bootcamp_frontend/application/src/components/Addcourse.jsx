import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddCourse = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: "",
    price: "",
    image: "",
    level: "beginner",
    scholarship: "no",
    bootcamp: "", // must select a bootcamp
  });

  const [bootcamps, setBootcamps] = useState([]);
  const navigate = useNavigate();

  // Fetch bootcamps for dropdown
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.bootcamp) {
      toast.error("Please select a bootcamp!");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      // Send POST request with bootcamp ID in URL
      const res = await fetch(
        `http://localhost:5000/api/v1/bootcamps/${form.bootcamp}/courses`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title: form.title,
            description: form.description,
            duration: form.duration,
            price: form.price,
            image: form.image,
            minimumSkill: form.level,
            scholarshipAvailable: form.scholarship === "yes",
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        toast.success("Course created successfully!");
        setTimeout(() => navigate("/allcourses"), 1500);
      } else {
        toast.error(data.error || "Failed to create course!");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="course-container">
      <ToastContainer position="top-right" autoClose={3000} />
      <form className="course-form" onSubmit={handleSubmit}>
        <h2>Create Course</h2>

        <input
          type="text"
          placeholder="Enter Title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          placeholder="Enter Description"
          name="description"
          rows="4"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          placeholder="Enter Duration"
          name="duration"
          value={form.duration}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          placeholder="Enter Price"
          name="price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          type="url"
          placeholder="Enter Image URL"
          name="image"
          value={form.image}
          onChange={handleChange}
        />

        <select name="level" value={form.level} onChange={handleChange}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>

        {/* Bootcamp dropdown (required) */}
        <select
          name="bootcamp"
          value={form.bootcamp}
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
              checked={form.scholarship === "yes"}
              onChange={handleChange}
            />
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="scholarship"
              value="no"
              checked={form.scholarship === "no"}
              onChange={handleChange}
            />
            No
          </label>
        </div>

        <button type="submit" className="btn">
          Create Course
        </button>
      </form>
    </div>
  );
};

export default AddCourse;
