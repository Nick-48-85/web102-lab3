import BaristaForm from "./components/BaristaForm";
import "./App.css";

function App() {
  return (
    <>
      <div className="title-container">
        <h1 className="title">
          <span className="coffee-icon">☕</span> On My Grind
        </h1>
        <p>So you think you can barista? Let's put that to the test...</p>
        <p className="student-info">Nicholas Campos | Z#: Z23649409</p>
      </div>
      <BaristaForm />
    </>
  );
}

export default App;
