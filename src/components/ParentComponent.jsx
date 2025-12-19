import ChildComponent from "./ChildComponent";

const ParentComponent = () => {
  const nama = "Adis";
  const kelas = "IF-04-05";

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <h3>Parent Component</h3>
      <ChildComponent nama={nama} kelas={kelas} />
    </div>
  );
};

export default ParentComponent;
