const VariableDisplay = () => {
    const nama = "Adisty";
    const umur = 19;
    const hobi = "ngopi"
    
    return (
    <div style={{
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px"
    }}>
        <p>Nama: {nama}</p>
        <p>Umur: {umur}</p>
        <p>Hobi: {hobi}</p>
    </div>
    );
};

export default VariableDisplay;

