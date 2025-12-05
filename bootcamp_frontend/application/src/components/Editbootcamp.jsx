import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { GlobalContext } from "../context/Globalstorage";

const EditBootcamp = () => {
  const { id } = useParams(); // ✅ get bootcamp id from URL
  const navigate = useNavigate();
  const { token } = useContext(GlobalContext); // ✅ get token if API is protected

  const [form, setForm] = useState({
    name: "",
    email: "",
    description: "",
    website: "",
    address: "",
    course: "webdev",
    image: "",
  });

  const [loading, setLoading] = useState(true);

  // ✅ Load existing bootcamp data from backend
  useEffect(() => {
    const fetchBootcamp = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/v1/bootcamps/${id}`);
        const data = await res.json();
        if (data.success) {
          setForm(data.data);
        } else {
          alert("Failed to load bootcamp");
        }
      } catch (err) {
        console.error("Error fetching bootcamp:", err);
        alert("Error fetching bootcamp data");
      }
      setLoading(false);
    };

    fetchBootcamp();
  }, [id]);

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle form submit (update instead of create)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:5000/api/v1/bootcamps/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ required if route is protected
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        alert("Bootcamp updated successfully!");
        navigate("/allbootcamps");
      } else {
        alert(data.error || "Failed to update bootcamp");
      }
    } catch (err) {
      console.error("Error updating bootcamp:", err);
      alert("Something went wrong while updating!");
    }
  };

  if (loading) {
    return <p>Loading bootcamp data...</p>;
  }

  return (
    <div className="bootcamp-container">
      <form className="bootcamp-form" onSubmit={handleSubmit}>
        <h2>Edit Bootcamp</h2>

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
         value={form.careers || []} 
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

        <button type="submit" className="btn">
          Update Bootcamp
        </button>
      </form>
    </div>
  );
};

export default EditBootcamp;
