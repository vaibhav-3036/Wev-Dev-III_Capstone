import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { get, post, put } from "../api.js";

function PropertyForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    type: "apartment",
    rent: "",
    bedrooms: 1,
    amenities: "",
    image: "",
    available: true
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) {
      const loadProperty = async () => {
        try {
          const data = await get("/properties/" + id);
          setForm({
            title: data.title,
            description: data.description,
            location: data.location,
            type: data.type,
            rent: data.rent,
            bedrooms: data.bedrooms,
            amenities: data.amenities.join(", "),
            image: data.image,
            available: data.available
          });
        } catch (err) {
          setError(err.message);
        }
      };
      loadProperty();
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = {
      ...form,
      amenities: form.amenities
        .split(",")
        .map((a) => a.trim())
        .filter((a) => a !== "")
    };

    try {
      if (id) {
        await put("/properties/" + id, body);
      } else {
        await post("/properties", body);
      }
      navigate("/owner");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>{id ? "Edit Property" : "Add Property"}</h2>
      {!id && <p>New listings are visible to tenants after the admin approves them.</p>}
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input name="title" value={form.title} onChange={handleChange} />
        </div>
        <div>
          <label>Description</label>
          <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
        </div>
        <div>
          <label>Location (area)</label>
          <input name="location" value={form.location} onChange={handleChange} />
        </div>
        <div>
          <label>Type</label>
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="villa">Villa</option>
            <option value="room">Room</option>
            <option value="pg">PG</option>
          </select>
        </div>
        <div>
          <label>Rent per month</label>
          <input type="number" name="rent" value={form.rent} onChange={handleChange} />
        </div>
        <div>
          <label>Bedrooms</label>
          <input type="number" name="bedrooms" value={form.bedrooms} onChange={handleChange} />
        </div>
        <div>
          <label>Amenities (separate with commas)</label>
          <input name="amenities" value={form.amenities} onChange={handleChange} />
        </div>
        <div>
          <label>Image URL</label>
          <input name="image" value={form.image} onChange={handleChange} />
        </div>
        {id && (
          <div>
            <label>
              <input
                type="checkbox"
                checked={form.available}
                onChange={(e) => setForm({ ...form, available: e.target.checked })}
              />
              Available for rent
            </label>
          </div>
        )}
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default PropertyForm;
