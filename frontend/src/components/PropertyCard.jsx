import { Link } from "react-router-dom";

function PropertyCard({ property, children }) {
  return (
    <div className="card">
      {property.image && <img src={property.image} alt={property.title} />}
      <h3>{property.title}</h3>
      <p>Location: {property.location}</p>
      <p>Type: {property.type}</p>
      <p>Rent: Rs {property.rent} per month</p>
      <p>Bedrooms: {property.bedrooms}</p>
      {property.amenities && property.amenities.length > 0 && (
        <p>Amenities: {property.amenities.join(", ")}</p>
      )}
      <Link to={"/property/" + property._id}>View Details</Link>
      {children}
    </div>
  );
}

export default PropertyCard;
