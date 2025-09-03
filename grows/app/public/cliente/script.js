document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatLog = document.getElementById("chat-log");

  function agregarMensaje(texto, tipo) {
    const msg = document.createElement("div");
    msg.className = `chat-message ${tipo}`;
    msg.textContent = texto;
    chatLog.appendChild(msg);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function responderComoBot(mensajeUsuario) {
    let respuesta = "No entendí tu solicitud 🤖";

    if (mensajeUsuario.includes("tarea")) {
      respuesta = "¿Qué tipo de tarea querés cargar? (Platea, revoque, instalación...)";
    } else if (mensajeUsuario.includes("seguimiento")) {
      respuesta = "Obra #123: Avance 60%, última inspección el 20/07. ¿Querés más detalles?";
    } else if (mensajeUsuario.includes("validar")) {
      respuesta = "Tenés 1 tarea pendiente de validación. ¿Querés revisarla?";
    } else if (mensajeUsuario.includes("cuadrilla")) {
      respuesta = "Cuadrilla asignada: #A42 (Nivel Oro - 4.8⭐)";
    }

    setTimeout(() => agregarMensaje(respuesta, "bot"), 800);
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = chatInput.value.trim();
    if (texto) {
      agregarMensaje(texto, "user");
      responderComoBot(texto.toLowerCase());
      chatInput.value = "";
    }
  });

  // Mensaje inicial
  agregarMensaje("Hola 👋 Soy GrowsBot. ¿En qué puedo ayudarte hoy?", "bot");
});