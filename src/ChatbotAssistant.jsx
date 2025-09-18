import React, { useEffect, useRef } from "react";
import { Player } from "@lottiefiles/react-lottie-player";
import robotBot3d from "./assets/Robot-Bot 3D.json";

const messages = {
  nombre:
    "Por favor ingresa tu nombre completo tal como aparece en tu identificación oficial. Ejemplo: Juan Pérez Gómez",
  dni: "El DNI debe contener 8 dígitos numéricos (El DNI debe ser del usuario registrado). Ejemplo: 45021312",
  correo:
    "Ingresa un correo electrónico válido (debe ser el mismo con el que te Registraste). Ejemplo: usuario@dominio.com",
  telefono:
    "Escribe tu número de teléfono a 9 dígitos, solo números. Ejemplo:993144215",
  placa:
    "La placa debe contener 6 caracteres alfanuméricos. separado por un guion en la cuarta posición. Ejemplo: ABC-123",
  empresaOtro:
    "Si seleccionaste 'Otra', por favor especifica el nombre de la empresa. Ejemplo: Pacifico",
  fecha:
    "Ingresa la fecha de la subasta (Formato dd/mm/yyyy). Ejemplo: 15/09/2025",
  monto: "Indica el monto a pagar en moneda de dolares. Ejemplo $2000",
  documento:
    "Sube hasta 5 archivos compatibles: PDF o image. El tamaño máximo es de 10 MB por archivo.",
  cuenta:
    "Numero de Cuenta desde la que se hizo el depósito. Ejemplo: 1949780405712",
  referencia: "Agrega la referencia o concepto del pago.",
  comentarios: "Agregar comentarios adicionales si es necesario.",
  documentoFacturacion:
    "Ingresa tu RUC si eres Empresa o DNI si eres persona natural, tu RUC (11 dígitos) o DNI (8 dígitos).",
  nombreFacturacion:
    "Ingresa tu nombre completo si eres persona natural, o la razón social si eres empresa.",
  default:
    "Selecciona un campo para recibir ayuda sobre cómo llenarlo correctamente.",
};

export default function ChatbotAssistant({ activeField }) {
  const messageRef = useRef();
  const containerRef = useRef();
  useEffect(() => {
    if (messageRef.current) {
      messageRef.current.classList.remove("fade-in");
      void messageRef.current.offsetWidth;
      messageRef.current.classList.add("fade-in");
    }
    if (containerRef.current) {
      // Sacude 5 veces (5 x 0.5s = 2.5s)
      let count = 0;
      const shakeInterval = setInterval(() => {
        containerRef.current.classList.remove("shake");
        void containerRef.current.offsetWidth;
        containerRef.current.classList.add("shake");
        count++;
        if (count >= 2) clearInterval(shakeInterval);
      }, 500);
      return () => clearInterval(shakeInterval);
    }
  }, [activeField]);

  return (
    <div ref={containerRef} className="chatbot-container chatbot-animate">
      <div className="chatbot-avatar">
        <span role="img" aria-label="Bot" style={{ fontSize: 28 }}>
          🤖
        </span>
      </div>
      <div style={{ width: "80px", margin: "0 auto" }}>
        <Player
          autoplay
          loop
          src={robotBot3d}
          style={{ height: "90px", width: "90px" }}
        />
      </div>
      <div className="chatbot-header">Asistente Virtual - BobPay</div>
      <div ref={messageRef} className="chatbot-message fade-in">
        {messages[activeField] || messages.default}
      </div>
    </div>
  );
}
