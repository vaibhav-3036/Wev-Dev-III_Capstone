import { useState, useEffect } from "react";
import { get, post } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";
import PropertyCard from "../components/PropertyCard.jsx";

function Home() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    type: "",
    minRent: "",
    maxRent: "",
    minBedrooms: "",
    maxBedrooms: "",
    sort: "newest"
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadProperties = async () => {
    try {
      const query = new URLSearchParams(filters).toString();
      const data = await get("/properties?" + query);
      setProperties(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadProperties();
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadProperties();
  };

  const saveProperty = async (id) => {
    setMessage("");
    setError("");
    try {
      await post("/saved", { propertyId: id });
      setMessage("Property saved");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Available Properties</h2>

      <form className="filters" onSubmit={handleSearch}>
        <input name="location" placeholder="Location" value={filters.location} onChange={handleChange} />
        <select name="type" value={filters.type} onChange={handleChange}>
          <option value="">All types</option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="villa">Villa</option>
          <option value="room">Room</option>
          <option value="pg">PG</option>
        </select>
        <input type="number" name="minRent" placeholder="Min rent" value={filters.minRent} onChange={handleChange} />
        <input type="number" name="maxRent" placeholder="Max rent" value={filters.maxRent} onChange={handleChange} />
        <input type="number" name="minBedrooms" placeholder="Min bedrooms" value={filters.minBedrooms} onChange={handleChange} />
        <input type="number" name="maxBedrooms" placeholder="Max bedrooms" value={filters.maxBedrooms} onChange={handleChange} />
        <select name="sort" value={filters.sort} onChange={handleChange}>
          <option value="newest">Newest first</option>
          <option value="rentAsc">Rent: low to high</option>
          <option value="rentDesc">Rent: high to low</option>
          <option value="bedrooms">Most bedrooms</option>
        </select>
        <button type="submit">Search</button>
      </form>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      {properties.length === 0 && <p>No properties found.</p>}

      {properties.map((p) => (
        <PropertyCard key={p._id} property={p}>
          {user && user.role === "tenant" && (
            <p>
              <button onClick={() => saveProperty(p._id)}>Save</button>
            </p>
          )}
        </PropertyCard>
      ))}
    </div>
  );
}

export default Home;
