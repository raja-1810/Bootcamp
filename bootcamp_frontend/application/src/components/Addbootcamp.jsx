import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddBootcamp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    description: "",
    website: "",
    address: "",
    careers: "web development", // default value
    image: ""
  });

  const navigate = useNavigate();

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("You must be logged in as a publisher to create a bootcamp");
        return;
      }

      const res = await fetch("http://localhost:5000/api/v1/bootcamps", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (data.success) {
        navigate("/allbootcamps");
      } else {
        alert(data.error || "Failed to create bootcamp");
      }
    } catch (error) {
      console.error("Error creating bootcamp:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="bootcamp-container">
      <form className="bootcamp-form" onSubmit={handleSubmit}>
        <h2>Create Bootcamp</h2>

        <input
          type="text"
          placeholder="Enter your Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          placeholder="Enter your Email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          placeholder="Write some description"
          name="description"
          rows="4"
          value={form.description}
          onChange={handleChange}
          required
        ></textarea>

        <input
          type="url"
          placeholder="Enter Website"
          name="website"
          value={form.website}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Enter Address"
          name="address"
          value={form.address}
          onChange={handleChange}
          required
        />

        <select
          name="careers"
          value={form.careers[0]}
          onChange={handleChange}
          required
        >
          <option value="web development">Web Development</option>
          <option value="react development">React Development</option>
          <option value="fullstack development">Fullstack Development</option>
          <option value="java development">Java Development</option>
          <option value="python development">Python Development</option>
          <option value="android development">Android Development</option>
          <option value="ux/ui development">UX/UI Development</option>
          <option value="business">Business</option>
          <option value="others">Others</option>
        </select>

        <input
          type="url"
          placeholder="Image URL"
          name="image"
          value={form.image}
          onChange={handleChange}
        />

        <button type="submit" className="btn">Create Bootcamp</button>
      </form>
    </div>
  );
};

export default AddBootcamp;
