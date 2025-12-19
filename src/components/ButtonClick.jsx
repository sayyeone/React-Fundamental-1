import { useState } from "react";

const ButtonClick = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    alert(`Tombol diklik ${count + 1} kali!`);
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
      <p>Tombol diklik: {count} kali</p>
      <button
        onClick={handleClick}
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
        Klik Saya!
      </button>
    </div>
  );
};

export default ButtonClick;