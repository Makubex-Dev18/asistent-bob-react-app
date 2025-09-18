import { useState } from "react";
import "./App.css";
import "./index.css";
import ChatbotAssistant from "./ChatbotAssistant";
import Formulario from "./Formulario";

function App() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    tipoPago: "",
    monto: "",
    referencia: "",
  });
  const [activeField, setActiveField] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFocus = (e) => {
    setActiveField(e.target.name);
  };

  const handleBlur = () => {
    setActiveField("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Formulario enviado correctamente!");
    // Aquí puedes agregar la lógica para enviar los datos
  };

  return (
    <>
      <Formulario
        form={form}
        handleChange={handleChange}
        handleFocus={handleFocus}
        handleBlur={handleBlur}
        handleSubmit={handleSubmit}
      />
      <ChatbotAssistant activeField={activeField} />
    </>
  );
}

export default App;
