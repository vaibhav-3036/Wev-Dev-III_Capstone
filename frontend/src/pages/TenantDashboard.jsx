import { useState, useEffect } from "react";
import { get, del } from "../api.js";
import PropertyCard from "../components/PropertyCard.jsx";

function TenantDashboard() {
  const [saved, setSaved] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setSaved(await get("/saved"));
      setEnquiries(await get("/enquiries/mine"));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const removeSaved = async (propertyId) => {
    try {
      await del("/saved/" + propertyId);
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      {error && <p className="error">{error}</p>}

      <h2>Saved Properties</h2>
      {saved.length === 0 && <p>You have not saved any property yet.</p>}
      {saved.map((s) => (
        <PropertyCard key={s._id} property={s.property}>
          <p>
            <button onClick={() => removeSaved(s.property._id)}>Remove</button>
          </p>
        </PropertyCard>
      ))}

      <h2>My Enquiries and Visit Requests</h2>
      {enquiries.length === 0 && <p>Nothing sent yet.</p>}
      {enquiries.map((e) => (
        <div className="card" key={e._id}>
          <h3>{e.property?.title}</h3>
          <p>Type: {e.type === "visit" ? "Visit request" : "Enquiry"}</p>
          {e.visitDate && <p>Visit date: {new Date(e.visitDate).toLocaleDateString()}</p>}
          <p>Your message: {e.message}</p>
          <p>Status: {e.status}</p>
          {e.reply && <p>Owner reply: {e.reply}</p>}
        </div>
      ))}
    </div>
  );
}

export default TenantDashboard;
