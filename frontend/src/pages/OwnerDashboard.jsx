import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { get, del } from "../api.js";
import OwnerEnquiryCard from "../components/OwnerEnquiryCard.jsx";

function OwnerDashboard() {
  const [properties, setProperties] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setProperties(await get("/properties/mine"));
      setEnquiries(await get("/enquiries/owner"));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const deleteProperty = async (id) => {
    if (window.confirm("Delete this property?")) {
      try {
        await del("/properties/" + id);
        loadData();
      } catch (err) {
        setError(err.message);
      }
    }
  };

  return (
    <div>
      {error && <p className="error">{error}</p>}

      <h2>My Properties</h2>
      {properties.length === 0 && <p>You have not added any property yet.</p>}
      {properties.map((p) => (
        <div className="card" key={p._id}>
          <h3>{p.title}</h3>
          <p>
            {p.location} | Rs {p.rent} | {p.type} | {p.bedrooms} bedrooms
          </p>
          <p>
            Approval: {p.status} | {p.available ? "Available" : "Not available"}
          </p>
          <Link to={"/edit/" + p._id}>Edit</Link>{" "}
          <button onClick={() => deleteProperty(p._id)}>Delete</button>
        </div>
      ))}

      <h2>Enquiries and Visit Requests</h2>
      {enquiries.length === 0 && <p>Nothing received yet.</p>}
      {enquiries.map((e) => (
        <OwnerEnquiryCard key={e._id} enquiry={e} onDone={loadData} />
      ))}
    </div>
  );
}

export default OwnerDashboard;
