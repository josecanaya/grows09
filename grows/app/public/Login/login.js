document.addEventListener("DOMContentLoaded", () => {
    const emailInput = document.getElementById("emailInput");
    const passwordInput = document.getElementById("passwordInput");
    const loginBtn = document.getElementById("loginBtn");
    const mensaje = document.getElementById("mensajeLogin");
  
    loginBtn.addEventListener("click", () => {
      const email = emailInput.value.trim();
      const password = passwordInput.value;
  
      if (!email || !password) {
        mostrarMensaje("Por favor completá todos los campos.", "error");
        return;
      }
  
      const usuario = JSON.parse(localStorage.getItem("usuarioActual"));
  
      if (!usuario || usuario.email !== email || usuario.password !== password) {
        mostrarMensaje("Usuario o contraseña incorrectos.", "error");
        return;
      }
  
      localStorage.setItem("conectado", "true");
  
      // Redirigir al panel correspondiente según tipo
      switch (usuario.tipo) {
        case "cliente":
          window.location.href = "../cliente/panel.html";
          break;
        case "socio":
          window.location.href = "../socio/panel.html";
          break;
        case "supervisor":
          window.location.href = "../supervisor/panel.html";
          break;
        default:
          mostrarMensaje("Tipo de usuario inválido.", "error");
      }
    });
  
    function mostrarMensaje(texto, tipo) {
      mensaje.textContent = texto;
      mensaje.style.color = tipo === "error" ? "red" : "green";
    }
  });