// ==========================================================
// 1. CONFIGURACIÓN E INICIALIZACIÓN DE FIREBASE FIRESTORE
// ==========================================================
const firebaseConfig = {
  apiKey: "AIzaSyC3Hu6G-q12KCwAQNKaCnGmIYTO3kGmc1M",
  authDomain: "archieval360-b23ec.firebaseapp.com",
  projectId: "archieval360-b23ec",
  storageBucket: "archieval360-b23ec.firebasestorage.app",
  messagingSenderId: "1021888486871",
  appId: "1:1021888486871:web:130c6c35eb40bb71b9ff92",
  measurementId: "G-2DREDRCRXG"
};

var db;

if (typeof firebase !== 'undefined') {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  db = firebase.firestore();
} else {
  console.error("Error: Las librerías de Firebase no se cargaron en el HTML.");
}

// ==========================================================
// 2. FUNCIONES DE NAVEGACIÓN Y VISTAS
// ==========================================================

function irAVista(idVista) {
  const paginas = document.querySelectorAll(".vista-page");
  const botones = document.querySelectorAll(".nav-btn");

  paginas.forEach(p => {
    if (p.id !== "vista-login") {
      p.classList.remove("active");
    }
  });
  
  const vistaTarget = document.getElementById(idVista);
  if (vistaTarget) {
    vistaTarget.classList.add("active");
  }

  botones.forEach(btn => {
    if (btn.getAttribute("data-target") === idVista || btn.getAttribute("data-aspecto") === idVista) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

// ==========================================================
// 3. FUNCIONES DE BASE DE DATOS (GUARDAR Y CARGAR)
// ==========================================================

async function guardarDiagnosticoEnNube() {
  if (!db) {
    alert("Firebase no está configurado correctamente.");
    return;
  }

  const nombreEntidad = document.getElementById("nombre-entidad")?.value || document.getElementById("ent-razon")?.value || "Entidad sin nombre";
  const fechaDiag = document.getElementById("fecha-diagnostico")?.value || new Date().toISOString().split('T')[0];
  const cumplimientoText = document.getElementById("dash-porcentaje-global")?.innerText || "0%";

  const respuestas = {};
  document.querySelectorAll('input[type="radio"]:checked').forEach((radio) => {
    if (radio.name) {
      respuestas[radio.name] = radio.value;
    }
  });

  const datosGuardar = {
    entidad: nombreEntidad,
    fecha: fechaDiag,
    usuario: document.getElementById("display-user-name")?.innerText || "Administrador",
    cumplimientoGlobal: cumplimientoText,
    respuestas: respuestas,
    fechaCreacion: firebase.firestore.FieldValue.serverTimestamp()
  };

  try {
    await db.collection("diagnosticos").add(datosGuardar);
    alert("¡Diagnóstico guardado exitosamente en la nube!");
  } catch (error) {
    console.error("Error al guardar en Firebase:", error);
    alert("Hubo un error al guardar el diagnóstico en la nube.");
  }
}

function cargarDiagnosticosDesdeNube() {
  const tablaBody = document.getElementById("tabla-registros-body");
  if (!tablaBody || !db) return;

  db.collection("diagnosticos").orderBy("fechaCreacion", "desc").onSnapshot((snapshot) => {
    tablaBody.innerHTML = "";

    if (snapshot.empty) {
      tablaBody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No hay diagnósticos registrados en la nube.</td></tr>`;
      return;
    }

    snapshot.forEach((doc) => {
      const data = doc.data();
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td><small>${doc.id.substring(0, 6)}</small></td>
        <td><strong>${data.entidad || 'Sin nombre'}</strong></td>
        <td>${data.fecha || 'N/A'}</td>
        <td>${data.usuario || 'Admin'}</td>
        <td><span class="badge" style="background:#e2e8f0; padding:2px 8px; border-radius:4px;">${data.cumplimientoGlobal || '0%'}</span></td>
        <td>
          <button class="btn btn-sm" style="padding: 4px 8px; font-size: 12px; background: #2b6cb0; color: #fff; border:none; border-radius:4px; cursor:pointer;" onclick="cargarDiagnosticoGuardado('${doc.id}')">👁️ Cargar</button>
        </td>
      `;
      tablaBody.appendChild(tr);
    });
  }, (error) => {
    console.error("Error consultando registros:", error);
  });
}

async function cargarDiagnosticoGuardado(docId) {
  try {
    const doc = await db.collection("diagnosticos").doc(docId).get();
    if (doc.exists) {
      const data = doc.data();
      
      if (document.getElementById("nombre-entidad")) document.getElementById("nombre-entidad").value = data.entidad || "";
      if (document.getElementById("ent-razon")) document.getElementById("ent-razon").value = data.entidad || "";
      if (document.getElementById("fecha-diagnostico")) document.getElementById("fecha-diagnostico").value = data.fecha || "";

      document.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);

      if (data.respuestas) {
        Object.keys(data.respuestas).forEach((name) => {
          const val = data.respuestas[name];
          const radio = document.querySelector(`input[name="${name}"][value="${val}"]`);
          if (radio) radio.checked = true;
        });
      }

      if (typeof procesarTodasLasCategorias === 'function') {
        procesarTodasLasCategorias();
      }

      irAVista("vista-resultados");
      alert(`Diagnóstico de "${data.entidad}" cargado con éxito.`);
    }
  } catch (error) {
    console.error("Error al recuperar el registro:", error);
  }
}

// ==========================================================
// 4. GENERACIÓN DE INFORME Y PLAN DE MEJORA
// ==========================================================

function generarInforme() {
  if (typeof procesarTodasLasCategorias === 'function') {
    procesarTodasLasCategorias();
  }

  const global = typeof calcularResultadoGeneral === 'function' ? calcularResultadoGeneral() : { porcentajeGlobal: 0, nivelGlobal: 'Pendiente' };
  
  // Rellenar datos institucionales en el informe
  const nombreEntidad = document.getElementById("nombre-entidad")?.value || document.getElementById("ent-razon")?.value || "No registrada";
  const nitEntidad = document.getElementById("ent-nit")?.value || "No especificado";
  const sectorEntidad = document.getElementById("ent-sector")?.value || "No especificado";
  const responsableEntidad = document.getElementById("ent-cargado-archivo")?.value || "No especificado";
  const fechaDiag = document.getElementById("fecha-diagnostico")?.value || new Date().toISOString().split('T')[0];
  const evaluador = document.getElementById("display-user-name")?.innerText || "Administrador";

  document.getElementById("informe-entidad-nombre").innerText = nombreEntidad;
  document.getElementById("inf-entidad").innerText = nombreEntidad;
  document.getElementById("inf-nit").innerText = nitEntidad;
  document.getElementById("inf-sector").innerText = sectorEntidad;
  document.getElementById("inf-responsable").innerText = responsableEntidad;
  document.getElementById("inf-fecha").innerText = fechaDiag;
  document.getElementById("inf-evaluador").innerText = evaluador;

  document.getElementById("inf-porcentaje").innerText = global.porcentajeGlobal + "%";
  document.getElementById("inf-nivel").innerText = global.nivelGlobal;

  // Generar desglose en la tabla del informe
  const tablaDesglose = document.getElementById("inf-tabla-desglose");
  if (tablaDesglose) {
    tablaDesglose.innerHTML = "";
    bancoPreguntas.forEach((grupo) => {
      const cat = diagnostico.categorias[grupo.categoriaClave] || { si: 0, no: grupo.preguntas.length, parcial: 0, total: grupo.preguntas.length };
      const puntos = (cat.si * 1.0) + (cat.parcial * 0.5);
      const porcentaje = cat.total > 0 ? Math.round((puntos / cat.total) * 100) : 0;

      tablaDesglose.innerHTML += `
        <tr>
          <td style="padding: 6px 8px;"><b>${grupo.tituloCategoria}</b></td>
          <td style="padding: 6px 8px; text-align: center; color: #16a34a; font-weight: bold;">${cat.si}</td>
          <td style="padding: 6px 8px; text-align: center; color: #d97706; font-weight: bold;">${cat.parcial}</td>
          <td style="padding: 6px 8px; text-align: center; color: #dc2626; font-weight: bold;">${cat.no}</td>
          <td style="padding: 6px 8px; text-align: center; font-weight: bold;">${porcentaje}%</td>
        </tr>
      `;
    });
  }

  // Mostrar el modal del informe
  document.getElementById("modal-informe")?.classList.remove("d-none");
}

function cerrarModalInforme() {
  document.getElementById("modal-informe")?.classList.add("d-none");
}

function descargarOImprimirInforme() {
  window.print();
}

function generarPlanMejora() {
  const tablaBody = document.getElementById("tabla-plan-mejora-body");
  const modal = document.getElementById("modal-plan-mejora");
  const nombreEntidadInput = document.getElementById("nombre-entidad") || document.getElementById("ent-razon");
  const planEntidadLabel = document.getElementById("plan-mejora-entidad-nombre");

  if (planEntidadLabel && nombreEntidadInput) {
    planEntidadLabel.innerText = nombreEntidadInput.value || "Entidad Evaluada";
  }

  if (!tablaBody) return;

  tablaBody.innerHTML = "";
  let contadorTotal = 1;

  bancoPreguntas.forEach((grupo) => {
    let filasAspecto = [];

    grupo.preguntas.forEach((item) => {
      const radio = document.querySelector(`input[name="${item.id}"]:checked`);
      const val = radio ? radio.value.toLowerCase() : "no";

      if (val === "no" || val === "parcial") {
        const estadoTexto = val === "no" ? "<b>NO</b>" : "<b>Parcial</b>";
        const claseBadge = val === "no" ? "color: #dc2626;" : "color: #d97706;";

        filasAspecto.push(`
          <tr>
            <td style="text-align: center; font-weight: bold;">${contadorTotal++}</td>
            <td><small><b>${grupo.tituloCategoria}</b></small></td>
            <td><b>${item.item || 'Ítem evaluado'}</b><br><small style="color: #64748b;">${item.texto}</small></td>
            <td style="text-align: center; ${claseBadge}">${estadoTexto}</td>
            <td style="font-size: 12px; line-height: 1.4;">${item.accion}</td>
          </tr>
        `);
      }
    });

    if (filasAspecto.length > 0) {
      tablaBody.innerHTML += filasAspecto.join("");
    }
  });

  if (contadorTotal === 1) {
    tablaBody.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 25px; color: #16a34a; font-weight: 600;">
          ✅ ¡Excelente! No se encontraron hallazgos ("No" o "Parcial"). La entidad cumple al 100% con los criterios.
        </td>
      </tr>
    `;
  }

  if (modal) {
    modal.classList.remove("d-none");
  }
}

function cerrarModalPlanMejora() {
  const modal = document.getElementById("modal-plan-mejora");
  if (modal) {
    modal.classList.add("d-none");
  }
}

// ==========================================================
// 5. EVENTOS Y LÓGICA PRINCIPAL AL CARGAR EL DOM
// ==========================================================

document.addEventListener("DOMContentLoaded", function () {

  if (typeof cargarDiagnosticosDesdeNube === 'function') {
    cargarDiagnosticosDesdeNube();
  }

  const btnCalcular = document.getElementById("btn-calcular") || document.getElementById("btn-ejecutar-calculo");
  if (btnCalcular) {
    btnCalcular.addEventListener("click", async function (e) {
      e.preventDefault();
      
      if (typeof procesarTodasLasCategorias === 'function') {
        procesarTodasLasCategorias();
      }
      
      if (typeof guardarDiagnosticoEnNube === 'function') {
        await guardarDiagnosticoEnNube();
      }
      
      if (typeof irAVista === 'function') {
        irAVista("vista-resultados");
      }
    });
  }

  // Asignación explícita de botones
  const btnPlanMejora = document.getElementById("btn-generar-plan-mejora");
  const btnInforme = document.getElementById("btn-generar-informe");

  if (btnPlanMejora) btnPlanMejora.onclick = generarPlanMejora;
  if (btnInforme) btnInforme.onclick = generarInforme;

});
