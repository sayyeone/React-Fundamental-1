import { useState } from "react";

const InputChange = () => {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <input
        type="text"
        placeholder="Ketik sesuatu..."
        value={text}
        onChange={handleChange}
        style={{
          padding: "8px",
          fontSize: "16px",
          width: "300px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />
      <p style={{ marginTop: "16px" }}>Anda mengetik: <strong>{text}</strong></p>
    </div>
  );
};

export default InputChange;