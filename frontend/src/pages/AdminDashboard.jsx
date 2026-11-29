import { useState, useEffect } from "react";
import { get, put } from "../api.js";

function AdminDashboard() {
  const [pending, setPending] = useState([]);
  const [areaRent, setAreaRent] = useState([]);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setPending(await get("/admin/properties/pending"));
      setAreaRent(await get("/admin/area-rent"));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const changeStatus = async (id, status) => {
    try {
      await put("/admin/properties/" + id + "/status", { status });
      loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      {error && <p className="error">{error}</p>}

      <h2>Listings Waiting for Approval</h2>
      {pending.length === 0 && <p>No pending listings.</p>}
      {pending.map((p) => (
        <div className="card" key={p._id}>
          <h3>{p.title}</h3>
          <p>
            {p.location} | Rs {p.rent} | {p.type} | {p.bedrooms} bedrooms
          </p>
          <p>{p.description}</p>
          <p>Owner: {p.owner?.name} ({p.owner?.email})</p>
          <button onClick={() => changeStatus(p._id, "approved")}>Approve</button>{" "}
          <button onClick={() => changeStatus(p._id, "rejected")}>Reject</button>
        </div>
      ))}

      <h2>Average Rent by Area</h2>
      {areaRent.length === 0 ? (
        <p>No approved properties yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Average rent (Rs)</th>
              <th>Properties</th>
            </tr>
          </thead>
          <tbody>
            {areaRent.map((a) => (
              <tr key={a.location}>
                <td>{a.location}</td>
                <td>{a.averageRent}</td>
                <td>{a.totalProperties}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminDashboard;
