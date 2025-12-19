import VariableDisplay from "./components/VariableDisplay";
import ParentComponent from "./components/ParentComponent";
import ButtonClick from "./components/ButtonClick";
import InputChange from "./components/InputChange";
import FormSubmit from "./components/FormSubmit";
import "./App.css";

function App() {
  return (
    <div style={{ minHeight: "100vh", padding: "40px 32px" }}>
      <h1 style={{ marginBottom: "32px" }}>React Learning Steps</h1>

      <section style={{ marginBottom: "40px" }}>
        <h2>Langkah 1: Menggunakan Variabel</h2>
        <VariableDisplay />
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2>Langkah 2: Mengirim Data dengan Props</h2>
        <ParentComponent />
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2>Langkah 3: Event Handling (onClick)</h2>
        <ButtonClick />
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2>Langkah 4: Event Handling (onChange)</h2>
        <InputChange />
      </section>

      <section style={{ marginBottom: "40px" }}>
        <h2>Langkah 5: Event Handling (onSubmit)</h2>
        <FormSubmit />
      </section>
    </div>
  );
}

export default App;