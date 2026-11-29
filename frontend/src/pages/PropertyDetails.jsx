import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { get, post } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

function PropertyDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [form, setForm] = useState({ type: "enquiry", message: "", visitDate: "" });
  const [info, setInfo] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProperty = async () => {
      try {
        const data = await get("/properties/" + id);
        setProperty(data);
      } catch (err) {
        setError(err.message);
      }
    };
    loadProperty();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveProperty = async () => {
    setInfo("");
    setError("");
    try {
      await post("/saved", { propertyId: id });
      setInfo("Property saved");
    } catch (err) {
      setError(err.message);
    }
  };

  const sendEnquiry = async (e) => {
    e.preventDefault();
    setInfo("");
    setError("");
    try {
      await post("/enquiries", { propertyId: id, ...form });
      setInfo("Sent to the owner");
      setForm({ type: "enquiry", message: "", visitDate: "" });
    } catch (err) {
      setError(err.message);
    }
  };

  if (!property) {
    return error ? <p className="error">{error}</p> : <p>Loading...</p>;
  }

  const isTenant = user && user.role === "tenant";

  return (
    <div>
      <h2>{property.title}</h2>
      {property.image && <img src={property.image} alt={property.title} width="300" />}
      <p>{property.description}</p>
      <p>Location: {property.location}</p>
      <p>Type: {property.type}</p>
      <p>Rent: Rs {property.rent} per month</p>
      <p>Bedrooms: {property.bedrooms}</p>
      <p>Amenities: {property.amenities.length > 0 ? property.amenities.join(", ") : "None listed"}</p>
      <p>Owner: {property.owner?.name}</p>
      <p>Status: {property.available ? "Available" : "Not available"}</p>

      {!user && (
        <p>
          <Link to="/login">Login</Link> as a tenant to save this property or contact the owner.
        </p>
      )}

      {isTenant && property.status === "approved" && property.available && (
        <div>
          <button onClick={saveProperty}>Save Property</button>

          <h3>Contact the Owner</h3>
          <form onSubmit={sendEnquiry}>
            <div>
              <label>I want to</label>
              <select name="type" value={form.type} onChange={handleChange}>
                <option value="enquiry">Ask a question</option>
                <option value="visit">Request a visit</option>
              </select>
            </div>
            {form.type === "visit" && (
              <div>
                <label>Visit date</label>
                <input type="date" name="visitDate" value={form.visitDate} onChange={handleChange} />
              </div>
            )}
            <div>
              <label>Message</label>
              <textarea name="message" rows="3" value={form.message} onChange={handleChange} />
            </div>
            <button type="submit">Send</button>
          </form>
        </div>
      )}

      {info && <p className="success">{info}</p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default PropertyDetails;
