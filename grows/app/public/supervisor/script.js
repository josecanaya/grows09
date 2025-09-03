
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('.menu button').forEach(button => {
    button.addEventListener('click', () => {
      const section = button.dataset.section;
      mostrarSeccion(section);
    });
  });

  function mostrarSeccion(seccion) {
    const visor = document.getElementById('visor-dinamico');

    switch (seccion) {
      case 'notificaciones':
        visor.innerHTML = `
          <h2>Notificaciones</h2>
          <ul>
            <li>Informe semanal recibido</li>
            <li>Nuevo comentario en obra #204</li>
          </ul>
        `;
        break;

      case 'obras':
        visor.innerHTML = `
          <h2>Obras</h2>
          <ul>
            <li>Obra en Rosario - Revoques</li>
            <li>Obra en Pueblo Esther - Instalaciones</li>
          </ul>
        `;
        break;
        case 'validaciones':
  visor.innerHTML = `
    <h2>Validación de Tareas</h2>
    <div class="tarea">
      <h3>Revoque - Obra #238</h3>
      <p>Socio: Juan Pérez</p>
      <label>Checklist:</label><br/>
      <input type="checkbox" /> Seguridad<br/>
      <input type="checkbox" /> Orden<br/>
      <input type="checkbox" /> Calidad<br/><br/>
      <label>Evaluación:</label>
      <select>
        <option value="5">⭐⭐⭐⭐⭐ Excelente</option>
        <option value="4">⭐⭐⭐⭐ Muy bueno</option>
        <option value="3">⭐⭐⭐ Bueno</option>
        <option value="2">⭐⭐ Regular</option>
        <option value="1">⭐ Malo</option>
      </select><br/><br/>
      <textarea placeholder="Comentario del supervisor..." rows="3" cols="40"></textarea><br/><br/>
      <button>✅ Validar tarea</button>
      <button>⚠️ Reportar incidencia</button>
      <button>⚠️ Evidencias</button>
    </div>
  `;
  break;

      case 'billetera':
        visor.innerHTML = `
          <h2>Billetera</h2>
          <p>Gastos del mes: $120.000</p>
          <p>Presupuesto restante: $80.000</p>
        `;
        break;

      case 'calendario':
        renderizarQuincenas();
        break;

      case 'oportunidades':
        visor.innerHTML = `
          <h2>Oportunidades</h2>
          <ul>
            <li>Postulación abierta: Supervisor para obra en Alvear</li>
            <li>Convocatoria: Control de calidad en zona norte</li>
          </ul>
        `;
        break;

      case 'cuentas':
        visor.innerHTML = `
          <h2>Cuentas</h2>
          <p>Responsable: María López</p>
          <p>Último cierre: 15/05/2025</p>
        `;
        break;

      default:
        renderizarQuincenas();
    }
  }

  renderizarQuincenas();
});

function renderizarQuincenas() {
  const visor = document.getElementById("visor-dinamico");
  visor.innerHTML = "";

  const hoy = new Date();
  let mes = hoy.getMonth();
  let anio = hoy.getFullYear();

  for (let i = 0; i < 4; i++) {
    const quincena = i % 2 === 0 ? 1 : 2;
    const calendario = crearCalendarioQuincena(mes, anio, quincena, hoy);
    visor.appendChild(calendario);

    if (quincena === 2) {
      mes++;
      if (mes > 11) {
        mes = 0;
        anio++;
      }
    }
  }
}

function crearCalendarioQuincena(mes, anio, quincena, fechaActual) {
  const nombreMes = new Date(anio, mes).toLocaleString("es-ES", { month: "long" });
  const contenedor = document.createElement("div");
  contenedor.className = "calendario";

  const titulo = document.createElement("h3");
  titulo.textContent = `${nombreMes} - Quincena ${quincena}`;
  contenedor.appendChild(titulo);

  const tabla = document.createElement("table");
  const diasSemana = ["L", "M", "X", "J", "V", "S", "D"];
  const thead = document.createElement("thead");
  const filaDias = document.createElement("tr");

  diasSemana.forEach(dia => {
    const th = document.createElement("th");
    th.textContent = dia;
    filaDias.appendChild(th);
  });

  thead.appendChild(filaDias);
  tabla.appendChild(thead);

  const tbody = document.createElement("tbody");
  const diasMes = new Date(anio, mes + 1, 0).getDate();
  const inicio = quincena === 1 ? 1 : 16;
  const fin = quincena === 1 ? 15 : diasMes;

  let diaActual = inicio;
  let fila = document.createElement("tr");
  let offset = new Date(anio, mes, inicio).getDay();
  offset = offset === 0 ? 6 : offset - 1;

  for (let i = 0; i < offset; i++) {
    const td = document.createElement("td");
    td.className = "vacio";
    fila.appendChild(td);
  }

  while (diaActual <= fin) {
    if (fila.children.length === 7) {
      tbody.appendChild(fila);
      fila = document.createElement("tr");
    }

    const td = document.createElement("td");
    td.textContent = diaActual;

    if (
      diaActual === fechaActual.getDate() &&
      mes === fechaActual.getMonth() &&
      anio === fechaActual.getFullYear()
    ) {
      td.classList.add("hoy");
    }

    fila.appendChild(td);
    diaActual++;
  }

  while (fila.children.length < 7) {
    const td = document.createElement("td");
    td.className = "vacio";
    fila.appendChild(td);
  }

  tbody.appendChild(fila);
  tabla.appendChild(tbody);
  contenedor.appendChild(tabla);

  return contenedor;
}
