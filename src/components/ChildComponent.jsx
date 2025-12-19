const ChildComponent = ({ nama, kelas }) => {
    return (
        <div style={{
            marginTop: "16px",
            padding: "16px",
            background: "#f0f0f0",
            borderRadius: "8px"
        }}>

        <h4>Child Component</h4>
        <p>Nama dari props: {nama}</p>
        <p>Kelas dari props: {kelas}</p>
        </div>
    );
};

export default ChildComponent;

