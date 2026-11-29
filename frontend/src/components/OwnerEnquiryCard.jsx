import { useState } from "react";
import { put } from "../api.js";

function OwnerEnquiryCard({ enquiry, onDone }) {
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");

  const send = async (status) => {
    try {
      await put("/enquiries/" + enquiry._id, { status, reply });
      onDone();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card">
      <h3>{enquiry.property?.title}</h3>
      <p>
        From: {enquiry.tenant?.name} ({enquiry.tenant?.email})
      </p>
      <p>Type: {enquiry.type === "visit" ? "Visit request" : "Enquiry"}</p>
      {enquiry.visitDate && (
        <p>Visit date: {new Date(enquiry.visitDate).toLocaleDateString()}</p>
      )}
      <p>Message: {enquiry.message}</p>
      <p>Status: {enquiry.status}</p>
      {enquiry.reply && <p>Your reply: {enquiry.reply}</p>}

      {enquiry.status === "pending" && (
        <div>
          <textarea
            rows="2"
            placeholder="Write a reply"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
          />
          {enquiry.type === "visit" ? (
            <div>
              <button onClick={() => send("accepted")}>Accept</button>{" "}
              <button onClick={() => send("declined")}>Decline</button>
            </div>
          ) : (
            <button onClick={() => send("replied")}>Send Reply</button>
          )}
        </div>
      )}
      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default OwnerEnquiryCard;
