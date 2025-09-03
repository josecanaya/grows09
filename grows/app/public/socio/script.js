document.addEventListener("DOMContentLoaded", () => {
  const panel = document.getElementById("panel");
  const usuario = JSON.parse(localStorage.getItem("usuarioActual"));
  let conectado = localStorage.getItem("conectado") === "true";

  // Redirige si no hay usuario o no está conectado
  if (!usuario || !conectado) {
    window.location.href = "../login/login.html";
    return;
  }

  // Mostrar el panel
  panel.classList.remove("oculto");

  // Mostrar datos de usuario
  document.getElementById("nombreUsuario").textContent = usuario.nombre;
  document.getElementById("avatarImg").src = usuario.foto || "default-avatar.png";

  // Elementos interactivos
  const toggleConexionBtn = document.getElementById("toggleConexion");
  const logoutBtn = document.getElementById("logoutBtn");
  const botonDescanso = document.getElementById("botonDescanso");
  const infoCentral = document.getElementById("infoCentral");
  const visor = document.getElementById("visor-dinamico");
  const menuButtons = document.querySelectorAll(".menu button");

  // Estado inicial UI
  actualizarBotones();

  // Eventos
  toggleConexionBtn.addEventListener("click", () => {
    conectado = !conectado;
    localStorage.setItem("conectado", conectado);
    actualizarBotones();
  });

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("usuarioActual");
    localStorage.removeItem("conectado");
    window.location.href = "../index.html";
  });

  if (botonDescanso) {
    botonDescanso.addEventListener("click", () => {
      botonDescanso.classList.toggle("descanso");
    });
  }

  menuButtons.forEach((button) => {
    button.addEventListener("click", () => {
      mostrarSeccion(button.dataset.section);
    });
  });

  function actualizarBotones() {
    if (conectado) {
      toggleConexionBtn.textContent = "⏹ Desconectarse";
      toggleConexionBtn.classList.remove("desconectado");
      if (botonDescanso) botonDescanso.classList.remove("oculto");
      logoutBtn.classList.add("oculto");
      if (infoCentral) infoCentral.classList.remove("hidden");
    } else {
      toggleConexionBtn.textContent = "⏺ Conectarse";
      toggleConexionBtn.classList.add("desconectado");
      if (botonDescanso) botonDescanso.classList.add("oculto");
      logoutBtn.classList.remove("oculto");
      if (infoCentral) infoCentral.classList.add("hidden");
    }
  }

  function mostrarSeccion(seccion) {
    switch (seccion) {
      case "tareas":
        visor.innerHTML = `
          <h2>🔧 Tareas en curso</h2>
          
          <div class="card-tarea-activa">
            <h4>🧱 Panel de ladrillo</h4>
            <p>📍 Rosario - Barrio Belgrano</p>
            <p>📅 Inicio: 5/8 - Est. Fin: 12/8</p>
            <p>⏳ Estado: <strong>En ejecución</strong></p>
      
            <div class="botones-tarea">
              <button class="boton-secundario" onclick="abrirChecklist()">✅ Ver Checklist</button>
              <button class="boton-secundario" onclick="abrirEvidencia()">📸 Cargar Evidencia</button>
            </div>
      
            <button class="finalizar-tarea">✅ Marcar como Finalizada</button>
          </div>
      
          <!-- Modal Checklist -->
          <div id="modal-checklist" class="modal oculto">
            <div class="modal-contenido">
              <span class="cerrar" onclick="cerrarChecklist()">&times;</span>
              <h3>✅ Checklist de tareas</h3>
              <ul class="checklist">
                <li><input type="checkbox"> Preparación del terreno</li>
                <li><input type="checkbox"> Compra de materiales</li>
                <li><input type="checkbox" checked> Cimentación</li>
                <li><input type="checkbox"> Mampostería</li>
              </ul>
            </div>
          </div>
      
          <!-- Modal Evidencia -->
          <div id="modal-evidencia" class="modal oculto">
            <div class="modal-contenido">
              <span class="cerrar" onclick="cerrarEvidencia()">&times;</span>
              <h3>📸 Subir evidencia</h3>
              <input type="file" multiple accept="image/*" onchange="mostrarMiniaturas(event)">
              <div id="galeria-evidencia" class="galeria"></div>
            </div>
          </div>
        `;
        break;
      case "oportunidades":
        visor.innerHTML = `
          <h2>🔎 Próximas oportunidades</h2>
      
          <div class="card-oportunidad">
            <button class="cerrar-tarjeta" onclick="this.parentElement.remove()">❌</button>
            <h4>🧱 Panel Ladrillo</h4>
            <p>📍 Rosario - Barrio Belgrano</p>
            <p>📐 <strong>50 m²</strong> - Altura 3m</p>
            <p>💲 <strong>Precio:</strong> $310.000</p>
            <p>📅 <strong>Inicio:</strong> 5/8</p>
            <p>⏱️ <strong>104 horas estimadas</strong></p>
            <div class="botones">
              <button class="aceptar">✅ Aceptar</button>
              <button class="rechazar">❌ Rechazar</button>
            </div>
          </div>
      
          <div class="card-oportunidad">
            <button class="cerrar-tarjeta" onclick="this.parentElement.remove()">❌</button>
            <h4>🎨 Revoque fino</h4>
            <p>📍 Rosario - España al 700</p>
            <p>📐 <strong>10 m²</strong> - Altura estándar</p>
            <p>💲 <strong>Precio:</strong> $48.000</p>
            <p>📅 <strong>Inicio:</strong> 18/7</p>
            <p>⏱️ <strong>16 horas estimadas</strong></p>
            <div class="botones">
              <button class="aceptar">✅ Aceptar</button>
              <button class="rechazar">❌ Rechazar</button>
            </div>
          </div>
      
          <div class="card-oportunidad">
            <button class="cerrar-tarjeta" onclick="this.parentElement.remove()">❌</button>
            <h4>🏗️ Columna fundación</h4>
            <p>📍 Rosario - Zona Sur, Ayacucho y Uriburu</p>
            <p>📐 <strong>6 columnas</strong> - Hierro Ø12</p>
            <p>💲 <strong>Precio:</strong> $95.000</p>
            <p>📅 <strong>Inicio:</strong> 20/7</p>
            <p>⏱️ <strong>32 horas estimadas</strong></p>
            <div class="botones">
              <button class="aceptar">✅ Aceptar</button>
              <button class="rechazar">❌ Rechazar</button>
            </div>
          </div>
      
          <div class="card-oportunidad">
            <button class="cerrar-tarjeta" onclick="this.parentElement.remove()">❌</button>
            <h4>🛠️ Reparaciones varias</h4>
            <p>📍 Funes - Zona norte</p>
            <p>📐 <strong>Revoque + cambio de puerta + pintura</strong></p>
            <p>💲 <strong>Precio:</strong> $125.000</p>
            <p>📅 <strong>Inicio:</strong> 22/7</p>
            <p>⏱️ <strong>40 horas estimadas</strong></p>
            <div class="botones">
              <button class="aceptar">✅ Aceptar</button>
              <button class="rechazar">❌ Rechazar</button>
            </div>
          </div>
        `;
        break;
        case "cuadrilla":
          visor.innerHTML = `
            <h2>👷‍♂️ Mi Cuadrilla</h2>
        
            <div class="info-cuadrilla">
              <p><strong>Nombre de la cuadrilla:</strong> Cuadrilla Alfa</p>
              <p><strong>Líder:</strong> Vos mismo 💪</p>
            </div>
        
            <h3>👥 Integrantes actuales</h3>
            <div id="lista-miembros" class="miembros-cuadrilla">
              <div class="miembro">
                <p><strong>René López</strong> — 🥇 Oro</p>
                <button onclick="quitarMiembro(this)">❌ Quitar</button>
              </div>
              <div class="miembro">
                <p><strong>Lucas Ramírez</strong> — 🥈 Plata</p>
                <button onclick="quitarMiembro(this)">❌ Quitar</button>
              </div>
              <div class="miembro">
                <p><strong>Tomás Benítez</strong> — 🟣 Platino</p>
                <button onclick="quitarMiembro(this)">❌ Quitar</button>
              </div>
            </div>
        
            <h4>➕ Agregar nuevo miembro</h4>
            <input type="text" id="nuevoNombre" placeholder="Nombre completo">
            <select id="nivelNuevo">
              <option value="🥉 Bronce">🥉 Bronce</option>
              <option value="🥈 Plata">🥈 Plata</option>
              <option value="🥇 Oro">🥇 Oro</option>
              <option value="🟣 Platino">🟣 Platino</option>
            </select>
            <button onclick="agregarMiembro()">Agregar</button>
          `;
          break;

      case "billetera":
        visor.innerHTML = `
          <h2>Billetera</h2>
          <p>Saldo disponible: $300.000</p>
          <p>Último retiro: $50.000</p>
        `;
        break;

      case "competencias":
        visor.innerHTML = `
          <h2>Competencias</h2>
          <ul>
            <li>Revoque</li>
            <li>Colocación de cerámicos</li>
            <li>Techos metálicos</li>
          </ul>
        `;
        break;

      case "ganancias":
        visor.innerHTML = `
          <h2>Ganancias</h2>
          <canvas id="graficoGanancias" style="width:100%; max-width:600px; height:200px;"></canvas>
        `;
        setTimeout(renderGrafico, 0);
        break;

      
        case "cuenta":
          // Insertar estilos dinámicos solo una vez
          if (!document.getElementById("estilo-cuenta")) {
            const estiloCuenta = document.createElement("style");
            estiloCuenta.id = "estilo-cuenta";
            estiloCuenta.textContent = `
              .cuenta-container {
                padding: 12px;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                color: #333;
              }
        
              .cuenta-container h2 {
                margin-bottom: 12px;
                font-size: 20px;
                color: #2e3e52;
                border-bottom: 2px solid #4a90e2;
                padding-bottom: 6px;
              }
        
              .cuenta-info {
                background-color: #f0f4fb;
                padding: 10px 14px;
                border-radius: 8px;
                margin-bottom: 14px;
                font-size: 14px;
              }
        
              .cuenta-info p {
                margin: 4px 0;
                font-weight: 600;
              }
        
              .nivel-card {
                background: white;
                border: 1px solid #d1d9e6;
                border-left: 6px solid #4a90e2;
                padding: 10px 12px;
                margin-bottom: 12px;
                border-radius: 8px;
                box-shadow: 0 2px 6px rgba(74, 144, 226, 0.15);
                font-size: 13px;
              }
        
              .nivel-card h4 {
                margin: 0 0 6px 0;
                font-size: 16px;
                color: #2e3e52;
              }
        
              .nivel-etiqueta {
                display: inline-block;
                padding: 2px 8px;
                border-radius: 12px;
                font-weight: 700;
                font-size: 12px;
                margin-left: 10px;
                vertical-align: middle;
                user-select: none;
              }
        
              .nivel-Hierro { background: #aaa; color: white; }
              .nivel-Bronce { background: #cd7f32; color: white; }
              .nivel-Plata { background: #c0c0c0; color: black; }
              .nivel-Palatino { background: #daa520; color: black; }
        
              .estrellas {
                font-size: 14px;
                color: #f5c518;
                margin: 6px 0;
              }
        
              .pago {
                font-weight: 700;
                color: #1e2d50;
              }
            `;
            document.head.appendChild(estiloCuenta);
          }
        
          visor.innerHTML = "";
        
          const socio = {
            nombre: "Juan Pérez",
            cuadrilla: "Cuadrilla 3",
            niveles: {
              estructura: { nivel: "Bronce", hh: 180, estrellas: 5 },
              obraGris: { nivel: "Plata", hh: 400, estrellas: 4 },
              terminaciones: { nivel: "Hierro", hh: 80, estrellas: 5 },
            }
          };
        
          const multiplicadores = {
            Hierro: 0.80,
            Bronce: 1.00,
            Plata: 1.20,
            Palatino: 1.40
          };
        
          const preciosBase = {
            estructura: 3850,
            obraGris: 4120,
            terminaciones: 4187
          };
        
          const estrellasBonus = estrellas => (estrellas === 5 ? 1.2 : 1.0);
          const capitalizar = str => str.charAt(0).toUpperCase() + str.slice(1);
        
          const container = document.createElement("div");
          container.className = "cuenta-container";
        
          const info = document.createElement("div");
          info.className = "cuenta-info";
          info.innerHTML = `
            <h2>Cuenta de Socio</h2>
            <p>👷 <strong>${socio.nombre}</strong></p>
            <p>🧱 <strong>${socio.cuadrilla}</strong></p>
          `;
          container.appendChild(info);
        
          for (let fase in socio.niveles) {
            const { nivel, hh, estrellas } = socio.niveles[fase];
            const mult = multiplicadores[nivel];
            const base = preciosBase[fase];
            const bonus = estrellasBonus(estrellas);
            const pago = (base * mult * bonus).toFixed(0);
        
            const card = document.createElement("div");
            card.className = "nivel-card";
        
            card.innerHTML = `
              <h4>🔧 ${capitalizar(fase)}
                <span class="nivel-etiqueta nivel-${nivel}">${nivel}</span>
              </h4>
              <p>Horas Hombre: ${hh} h</p>
              <p class="estrellas">⭐ ${estrellas} estrellas</p>
              <p class="pago">Pago: $${pago}/hh</p>
            `;
        
            container.appendChild(card);
          }
        
          visor.appendChild(container);
          break;
        

      case "notificaciones":
        visor.innerHTML = `
          <h2>Notificaciones</h2>
          <ul>
            <li>Nuevo pago disponible</li>
            <li>Postulación aceptada en obra #239</li>
          </ul>
        `;
        break;

      default:
        renderizarQuincenas();
        break;
    }
  }

  function renderGrafico() {
    const canvas = document.getElementById("graficoGanancias");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const datos = [150000, 180000, 220000, 200000];
    const etiquetas = ["Q1", "Q2", "Q3", "Q4"];
    const max = Math.max(...datos);

    const style = getComputedStyle(canvas);
    canvas.width = parseInt(style.width);
    canvas.height = parseInt(style.height);

    const margen = 40;
    const ancho = canvas.width;
    const alto = canvas.height;
    const anchoBarra = (ancho - margen * 2) / datos.length - 20;

    ctx.clearRect(0, 0, ancho, alto);
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";

    datos.forEach((valor, i) => {
      const x = margen + i * ((ancho - margen * 2) / datos.length);
      const altura = (valor / max) * (alto - margen * 2);
      const y = alto - altura - margen;

      ctx.fillStyle = "#4a90e2";
      ctx.fillRect(x, y, anchoBarra, altura);

      ctx.fillStyle = "#333";
      ctx.fillText(etiquetas[i], x + anchoBarra / 2, alto - 10);
      ctx.fillText(`$${valor.toLocaleString()}`, x + anchoBarra / 2, y - 5);
    });
  }

  function renderizarQuincenas() {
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
    const nombreMes = new Date(anio, mes).toLocaleString("es-ES", {
      month: "long",
    });
    const contenedor = document.createElement("div");
    contenedor.className = "calendario";

    const titulo = document.createElement("h3");
    titulo.textContent = nombreMes + (quincena === 1 ? " - 1ª Quincena" : " - 2ª Quincena");
    contenedor.appendChild(titulo);

    const tabla = document.createElement("table");
    const diasSemana = ["L", "M", "X", "J", "V", "S", "D"];
    const thead = document.createElement("thead");
    const filaDias = document.createElement("tr");

    diasSemana.forEach((dia) => {
      const th = document.createElement("th");
      th.textContent = dia;
      filaDias.appendChild(th);
    });
    thead.appendChild(filaDias);
    tabla.appendChild(thead);

    const tbody = document.createElement("tbody");
    const diasMes = new Date(anio, mes + 1, 0).getDate();
    const diaInicio = quincena === 1 ? 1 : 16;
    const diaFin = quincena === 1 ? 15 : diasMes;

    let fila = document.createElement("tr");
    let primerDiaSemana = new Date(anio, mes, diaInicio).getDay();
    primerDiaSemana = primerDiaSemana === 0 ? 7 : primerDiaSemana;

    for (let i = 1; i < primerDiaSemana; i++) {
      fila.appendChild(document.createElement("td"));
    }

    for (let dia = diaInicio; dia <= diaFin; dia++) {
      const celda = document.createElement("td");
      celda.textContent = dia;

      if (
        fechaActual.getDate() === dia &&
        fechaActual.getMonth() === mes &&
        fechaActual.getFullYear() === anio
      ) {
        celda.classList.add("hoy");
      }

      fila.appendChild(celda);

      if (fila.children.length === 7) {
        tbody.appendChild(fila);
        fila = document.createElement("tr");
      }
    }

    while (fila.children.length < 7) {
      fila.appendChild(document.createElement("td"));
    }

    tbody.appendChild(fila);
    tabla.appendChild(tbody);
    contenedor.appendChild(tabla);
    return contenedor;
  }

  // Mostrar quincenas al inicio
  renderizarQuincenas();
});









function abrirChecklist() {
  document.getElementById('modal-checklist').classList.remove('oculto');
}

function cerrarChecklist() {
  document.getElementById('modal-checklist').classList.add('oculto');
}

function abrirEvidencia() {
  document.getElementById('modal-evidencia').classList.remove('oculto');
}

function cerrarEvidencia() {
  document.getElementById('modal-evidencia').classList.add('oculto');
}

function quitarMiembro(btn) {
  btn.parentElement.remove();
}

function agregarMiembro() {
  const nombre = document.getElementById("nuevoNombre").value.trim();
  const nivel = document.getElementById("nivelNuevo").value;

  if (nombre === "") return alert("Ingresá un nombre válido.");

  const lista = document.getElementById("lista-miembros");
  const nuevo = document.createElement("div");
  nuevo.className = "miembro";
  nuevo.innerHTML = `
    <p><strong>${nombre}</strong> — ${nivel}</p>
    <button onclick="quitarMiembro(this)">❌ Quitar</button>
  `;
  lista.appendChild(nuevo);
  document.getElementById("nuevoNombre").value = "";
}






