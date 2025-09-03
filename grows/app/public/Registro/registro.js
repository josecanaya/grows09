document.addEventListener("DOMContentLoaded", () => {
  const tipo = document.getElementById("tipo");
  const extrasCliente = document.getElementById("extras-cliente");
  const extrasSocio = document.getElementById("extras-socio");
  const extrasSupervisor = document.getElementById("extras-supervisor");

  tipo.addEventListener("change", () => {
    extrasCliente.style.display = "none";
    extrasSocio.style.display = "none";
    extrasSupervisor.style.display = "none";

    if (tipo.value === "cliente") extrasCliente.style.display = "block";
    if (tipo.value === "socio") extrasSocio.style.display = "block";
    if (tipo.value === "supervisor") extrasSupervisor.style.display = "block";
  });

  document.getElementById("form-registro").addEventListener("submit", e => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const dni = document.getElementById("dni").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const password = document.getElementById("password").value;
    const confirmar = document.getElementById("confirmar").value;
    const tipoUsuario = tipo.value;

    if (!nombre || !dni || !email || !telefono || !password || !confirmar || !tipoUsuario) {
      mostrarMensaje("Todos los campos son obligatorios.", "error");
      return;
    }

    if (password !== confirmar) {
      mostrarMensaje("Las contraseñas no coinciden.", "error");
      return;
    }

    const datosExtra = {};

    if (tipoUsuario === "cliente") {
      datosExtra.localidad = document.getElementById("obra-localidad").value;
      datosExtra.presupuesto = document.getElementById("obra-presupuesto").value;
    }

    if (tipoUsuario === "socio") {
      datosExtra.especialidad = document.getElementById("especialidad").value;
      datosExtra.zona = document.getElementById("zona").value;
      datosExtra.disponibilidad = document.getElementById("disponibilidad").value;
    }

    if (tipoUsuario === "supervisor") {
      datosExtra.experiencia = document.getElementById("experiencia").value;
      datosExtra.matricula = document.getElementById("matricula").value;
    }

    const usuario = {
      nombre,
      dni,
      email,
      telefono,
      password,
      tipo: tipoUsuario,
      ...datosExtra
    };

    // Guardamos usuario en localStorage simulando "registro"
    localStorage.setItem("usuarioActual", JSON.stringify(usuario));

    mostrarMensaje("Registro exitoso. Redirigiendo a la página principal...", "ok");

    // Redirección al index.html en la carpeta superior
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 1500);
  });

  function mostrarMensaje(texto, tipo) {
    const p = document.getElementById("mensaje");
    p.textContent = texto;
    p.style.color = tipo === "ok" ? "green" : "red";
  }
});
