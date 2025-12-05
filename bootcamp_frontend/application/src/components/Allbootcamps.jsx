import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { GlobalContext } from "../context/Globalstorage";

const AllBootcamps = () => {
  const [bootcamps, setBootcamps] = useState([]);
  const { role } = useContext(GlobalContext);
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    const fetchBootcamps = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/v1/bootcamps");
        const data = await res.json();
        if (data.success) {
          setBootcamps(data.data);
        }
      } catch (error) {
        console.error("Error fetching bootcamps:", error);
      }
      setLoader(false);
    };

    fetchBootcamps();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this bootcamp?")) return;
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://localhost:5000/api/v1/bootcamps/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (data.success) {
        setBootcamps(bootcamps.filter((bootcamp) => bootcamp._id !== id));
      } else {
        alert(data.error || "Failed to delete bootcamp");
      }
    } catch (error) {
      console.error("Error deleting bootcamp:", error);
    }
  };

  return (
    <div className="all-bootcamps-container">
      <h1 className="all-bootcamps-title">All Bootcamps</h1>

      {loader ? (
        <div className="loader-container">
          <div className="loader"></div>
          <p>Loading bootcamps...</p>
        </div>
      ) : bootcamps.length === 0 ? (
        <p className="no-bootcamps">No bootcamps available</p>
      ) : (
        <ul className="bootcamps-list">
          {bootcamps.map((bootcamp) => (
            <li key={bootcamp._id} className="bootcamp-card">
              {bootcamp.image && (
                <img
                  src={bootcamp.image}
                  alt={bootcamp.name}
                  className="bootcamp-img"
                />
              )}

              <div className="bootcamp-details">
                <h3 className="bootcamp-name">{bootcamp.name}</h3>
                <p className="bootcamp-email"><strong>Email:</strong> {bootcamp.email}</p>
                <p className="bootcamp-description">
                  <strong>Description:</strong> {bootcamp.description || "No description available"}
                </p>
                <p className="bootcamp-website">
                  <strong>Website:</strong>{" "}
                  <a href={bootcamp.website} target="_blank" rel="noreferrer">
                    {bootcamp.website}
                  </a>
                </p>
                <p className="bootcamp-address"><strong>Address:</strong> {bootcamp.address}</p>
                {bootcamp.careers && bootcamp.careers.length > 0 && (
                  <p className="bootcamp-careers"><strong>Course:</strong> {bootcamp.careers.join(", ")}</p>
                )}

                {role === "publisher" && (
                  <div className="bootcamp-actions">
                    <Link to={`/editbootcamp/${bootcamp._id}`}>
                      <button className="btnn btn-edit">Edit Bootcamp</button>
                    </Link>
                    <button
                      className="btnn btn-delete"
                      onClick={() => handleDelete(bootcamp._id)}
                    >
                      Delete Bootcamp
                    </button>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AllBootcamps;
