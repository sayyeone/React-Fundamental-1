import { useState } from "react";

const FormSubmit = () => {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (nama && email) {
      setSubmitted(true);
      alert(`Data terkirim!\nNama: ${nama}\nEmail: ${email}`);
    } else {
      alert("Mohon isi semua field!");
    }
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "16px" }}>
          <input
            type="text"
            placeholder="Nama"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            style={{
              padding: "8px",
              fontSize: "16px",
              width: "300px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
        </div>
        <div style={{ marginBottom: "16px" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "8px",
              fontSize: "16px",
              width: "300px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            borderRadius: "4px",
            border: "none",
            backgroundColor: "#606b7e",
            color: "white",
          }}
        >
          Submit
        </button>
      </form>

      {submitted && (
        <div style={{ marginTop: "20px", padding: "16px", background: "#d4edda", borderRadius: "8px" }}>
          <p> Data berhasil dikirim!</p>
          <p>Nama: {nama}</p>
          <p>Email: {email}</p>
        </div>
      )}
    </div>
  );
};

export default FormSubmit;