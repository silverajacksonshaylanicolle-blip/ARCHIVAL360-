const bancoPreguntas = [
  {
    categoriaClave: "aspectosAdministrativos",
    tituloCategoria: "1. Aspectos Administrativos, Institucionales y Recursos",
    preguntas: [
      { id: "admin_1", item: "Comité Interno de Archivo", texto: "¿La entidad ha conformado el Comité Interno de Archivo mediante acto administrativo?", accion: "Formalizar la conformación del Comité Interno de Archivo mediante acto administrativo firmado por la alta dirección." },
      { id: "admin_2", item: "Integración del Comité", texto: "¿Los miembros del Comité Interno de Archivo corresponden a los previstos en el Decreto 1080 de 2015?", accion: "Ajustar la integración del Comité incorporando los roles definidos en la normativa nacional vigente." },
      { id: "admin_3", item: "Funciones del Comité", texto: "¿Las funciones del Comité Interno de Archivo se encuentran ajustadas a la normativa vigente?", accion: "Actualizar el reglamento interno del Comité especificando sus funciones legales y de seguimiento." },
      { id: "admin_4", item: "Coordinación Archivo Territorial", texto: "¿En el territorio o entidad se ha creado o coordinado el Archivo General del Territorio?", accion: "Establecer enlaces institucionales y articular los lineamientos con el Archivo General del Territorio." },
      { id: "admin_5", item: "Organigrama Institucional", texto: "¿Tiene la entidad el organigrama por dependencias actualizado?", accion: "Aprobar y socializar el organigrama administrativo actualizado que refleje la estructura vigente." },
      { id: "admin_6", item: "Manual de Funciones", texto: "¿Cuenta la entidad con el Manual de Funciones y Procedimientos actualizado?", accion: "Actualizar el Manual Especifico de Funciones e incorporar las responsabilidades en gestión documental." },
      { id: "admin_7", item: "Entrega de Archivos por Retiro", texto: "¿En el Manual de Funciones se regula el recibo y la entrega de documentos por retiro de servidores?", accion: "Normar formalmente la obligación del diligenciamiento y firma del FUID durante el acta de entrega de cargo." },
      { id: "admin_8", item: "Mapa de Procesos", texto: "¿La entidad cuenta con el Mapa de Procesos institucional actualizado?", accion: "Actualizar el mapa de procesos integrando la gestión documental como proceso transversal de apoyo." },
      { id: "admin_9", item: "Actos de Creación de Dependencias", texto: "¿Existen actos administrativos que formalicen la creación de dependencias y asignación de funciones?", accion: "Compilar y formalizar mediante actos administrativos la estructura orgánica y funcional de la entidad." },
      { id: "admin_10", item: "Unidad de Gestión Documental", texto: "¿Se ha designado formalmente la función archivística a una dependencia o unidad específica?", accion: "Designar mediante acto administrativo la unidad organizativa responsable de liderar la gestión documental." },
      { id: "admin_11", item: "Política de Gestión Documental", texto: "¿La entidad ha formulado e implementado su Política de Gestión Documental?", accion: "Formular, aprobar y publicar la Política de Gestión Documental acorde a las normas del AGN." },
      { id: "admin_12", item: "Estructuración Archivo Central", texto: "¿La entidad ha conformado y estructurado el Archivo Central institucional?", accion: "Adecuar la infraestructura y designar personal técnico capacitado para la operación del Archivo Central." },
      { id: "admin_13", item: "Salvaguarda de Derechos Humanos", texto: "¿Se contemplan funciones relacionadas con la garantía y salvaguarda de Derechos Humanos en los archivos?", accion: "Diseñar protocolos especiales de identificación, conservación y acceso a fondos documentales de DDHH." },
      { id: "admin_14", item: "Archivo Histórico", texto: "¿La entidad ha creado e independizado el Archivo Histórico (si aplica)?", accion: "Organizar e independizar física y lógicamente el fondo documental histórico de la institución." },
      { id: "admin_15", item: "Presupuesto Asignado", texto: "¿Existe un presupuesto asignado formalmente para las funciones de archivo durante la vigencia?", accion: "Gestión e inclusión de un rubro presupuestal específico para la operación del sistema de archivos." },
      { id: "admin_16", item: "Presupuesto Operativo", texto: "¿El presupuesto asignado cubre gastos de funcionamiento operativo del archivo?", accion: "Asignar partidas financieras directas para insumos, foliación, unidades de conservación y papelería técnica." },
      { id: "admin_17", item: "Presupuesto de Inversión", texto: "¿El presupuesto asignado cubre proyectos de inversión para el sistema de archivo?", accion: "Formular proyectos de inversión viabilizados para la modernización y actualización tecnológica del archivo." },
      { id: "admin_18", item: "Ejecución de Proyectos SGDEA", texto: "¿Se han contratado o ejecutado proyectos específicos para el sistema de archivo o SGDEA?", accion: "Planificar la contratación y despliegue del Software de Gestión Documental Electrónica (SGDEA)." },
      { id: "admin_19", item: "Suficiencia Presupuestal PINAR/PGD", texto: "¿Ha sido suficiente el presupuesto asignado para ejecutar el PINAR o PGD?", accion: "Reajustar el Plan Anual de Adquisiciones garantizando el respaldo financiero del PINAR." },
      { id: "admin_20", item: "Capacitación Especializada", texto: "¿Los funcionarios o contratistas de archivo han recibido capacitación en programas afines a su labor?", accion: "Estructurar un plan de capacitación en archivística y gestión documental para el equipo técnico." },
      { id: "admin_21", item: "Capacitación Archivos de Gestión", texto: "¿Los servidores públicos han sido capacitados en manejo y organización de archivos de gestión?", accion: "Impartir capacitaciones periódicas a las dependencias sobre la organización de sus carpetas físicas y electrónicas." },
      { id: "admin_22", item: "Inventarios por Transferencia/Retiro", texto: "¿Los servidores públicos reciben y entregan debidamente inventariados los archivos de su oficina?", accion: "Exigir el diligenciamiento obligatorio del FUID de entrega en todo movimiento de personal." },
      { id: "admin_23", item: "Capacitación en Emergencias", texto: "¿Se ha capacitado al personal sobre la conducta y protocolos a seguir en situaciones de emergencia?", accion: "Realizar talleres y simulacros de salvamento documental enfocados en la atención de siniestros." },
      { id: "admin_24", item: "Personal Ventanilla de Correspondencia", texto: "¿La Unidad de Correspondencia cuenta con personal suficiente para el volumen de tramitación?", accion: "Evaluar las cargas laborales y reforzar el talento humano asignado a la recepción y radicación." },
      { id: "admin_25", item: "Apoyo Directivo", texto: "¿La alta dirección apoya formalmente las actividades y planes del área de archivo?", accion: "Presentar avances trimestrales ante el Comité para afianzar el compromiso de la alta dirección." }
    ]
  },
  {
    categoriaClave: "instrumentosArchivisticos",
    tituloCategoria: "2. Instrumentos Archivísticos y Gestión Documental",
    preguntas: [
      { id: "inst_1", item: "Cuadro de Clasificación Documental (CCD)", texto: "¿La entidad cuenta con el Cuadro de Clasificación Documental (CCD) adoptado?", accion: "Elaborar y adoptar el Cuadro de Clasificación Documental atendiendo a la estructura orgánica vigente." },
      { id: "inst_2", item: "Tablas de Retención Documental (TRD)", texto: "¿Tiene la entidad aprobadas, convalidadas e implementadas las Tablas de Retención Documental (TRD)?", accion: "Formular, aprobar y convalidar las TRD ante el Consejo Departamental o Distrital de Archivos." },
      { id: "inst_3", item: "Aplicación de TRD", texto: "¿Las TRD vigentes se encuentran aplicadas en la totalidad de las dependencias?", accion: "Iniciar la fase de implementación de TRD mediante la organización física de archivos de gestión por series." },
      { id: "inst_4", item: "Socialización de TRD", texto: "¿Las TRD aprobadas han sido socializadas y publicadas a todos los servidores de la entidad?", accion: "Publicar las TRD en la Intranet/web institucional y realizar jornadas de socialización general." },
      { id: "inst_5", item: "Actualización de TRD", texto: "¿Se realiza actualización periódica de las TRD conforme a los cambios estructurales?", accion: "Realizar la modificación o actualización de las TRD según reestructuraciones orgánicas recientes." },
      { id: "inst_6", item: "Programa de Gestión Documental (PGD)", texto: "¿Se cuenta con el Programa de Gestión Documental (PGD) aprobado e implementado?", accion: "Diseñar, formalizar e implementar el PGD contemplando los 8 procesos de la gestión documental." },
      { id: "inst_7", item: "Procesos PGD Integrados", texto: "¿El PGD contempla los procesos de producción, gestión, trámite, organización y disposición?", accion: "Ajustar la guía del PGD integrando los componentes operativos y tecnológicos faltantes." },
      { id: "inst_8", item: "Seguimiento al PGD", texto: "¿Se hace seguimiento y evaluación periódica a las metas establecidas en el PGD?", accion: "Establecer indicadores de gestión para evaluar semestralmente el cumplimiento del PGD." },
      { id: "inst_9", item: "Tablas de Valoración Documental (TVD)", texto: "¿Se han aprobado e implementado las Tablas de Valoración Documental (TVD) para fondos acumulados?", accion: "Elaborar y convalidar las TVD para la intervención técnica del fondo acumulado institucional." },
      { id: "inst_10", item: "Banco Terminológico (BANTER)", texto: "¿Se cuenta con un Banco Terminológico (BANTER) institucional formalizado?", accion: "Desarrollar y adoptar el BANTER para estandarizar la denominación de series y subseries." },
      { id: "inst_11", item: "Tabla de Control de Acceso", texto: "¿Tiene la entidad aprobada y publicada la Tabla de Control de Acceso para la reserva documental?", accion: "Diseñar la Tabla de Control de Acceso definiendo niveles de restricción y reserva legal." },
      { id: "inst_12", item: "Implementación SGDEA", texto: "¿Se cuenta con un Sistema de Gestión Documental Electrónica de Archivos (SGDEA) funcionando?", accion: "Adquirir o parametrizar una plataforma SGDEA acorde con la normativa del AGN." },
      { id: "inst_13", item: "Requisitos del SGDEA", texto: "¿El SGDEA garantiza la autenticidad, integridad, disponibilidad y trazabilidad de los documentos?", accion: "Configurar pistas de auditoría, firma digital/electrónica y metadatos estándar en el SGDEA." },
      { id: "inst_14", item: "Principios Archivísticos", texto: "¿Los documentos se clasifican respetando el principio de procedencia y orden original?", accion: "Capacitar e intervenir las carpetas garantizando la reconstrucción de trámites por orden cronológico." },
      { id: "inst_15", item: "Foliación de Expedientes", texto: "¿Los expedientes físicos se encuentran foliados de manera continua, legible y en lápiz grafito?", accion: "Corregir e iniciar la foliación sistemática en lápiz de grafito (HB o 2B) en el extremo superior derecho." },
      { id: "inst_16", item: "Rotulación de Carpetas", texto: "¿Se realiza la correcta apertura, rotulación e identificación de carpetas y unidades de conservación?", accion: "Estandarizar los rótulos de carpetas utilizando el formato institucional (Serie, Subserie, Fechas, Folios)." },
      { id: "inst_17", item: "Documentos de Apoyo", texto: "¿Los documentos de apoyo se mantienen separados de los documentos de archivo oficial?", accion: "Depurar los archivos de gestión retirando copias, borradores y documentos no esenciales." },
      { id: "inst_18", item: "Transferencias Primarias", texto: "¿Se realizan transferencias documentales primarias hacia el archivo central según el cronograma?", accion: "Elaborar el Cronograma Anual de Transferencias y ejecutar los traslados desde las oficinas." },
      { id: "inst_19", item: "Inventario FUID", texto: "¿Las transferencias documentales se acompañan del Formato Único de Inventario Documental (FUID)?", accion: "Hacer obligatorio el acompañamiento del FUID físico y digital en cada transferencia." },
      { id: "inst_20", item: "Transferencias Secundarias", texto: "¿Se realizan transferencias secundarias de los documentos con valor histórico o patrimonial?", accion: "Transferir al Archivo General los expedientes con disposición final de conservación total." },
      { id: "inst_21", item: "Retención Documental", texto: "¿Se aplican de manera rigurosa los tiempos de permanencia en archivo establecidos en la TRD?", accion: "Auditar las fechas de cierre de expedientes para aplicar oportunamente los tiempos de retención." },
      { id: "inst_22", item: "Eliminación Documental", texto: "¿Las eliminaciones documentales se realizan con aprobación del Comité Interno y publicación de actas?", accion: "Someter al Comité Interno las actas de eliminación e inventarios para su debida aprobación." },
      { id: "inst_23", item: "Préstamo de Documentos", texto: "¿Existen procedimientos regulados para la consulta, préstamo y devolución de expedientes?", accion: "Redactar e implementar el procedimiento formal de consulta y préstamo físico/digital." },
      { id: "inst_24", item: "Control de Préstamos", texto: "¿Se lleva un libro de registro o control sistemático sobre los préstamos de documentos?", accion: "Implementar la planilla o módulo de control digital de vales de préstamo y vencimientos." },
      { id: "inst_25", item: "Inventarios Actualizados", texto: "¿Se cuenta con inventarios documentales (FUID) actualizados en todos los niveles de archivo?", accion: "Realizar jornadas de inventario físico para actualizar las bases de datos de los depósitos." }
    ]
  },
  {
    categoriaClave: "preservacionConservacion",
    tituloCategoria: "3. Preservación, Conservación e Instalaciones",
    preguntas: [
      { id: "pres_1", item: "Ubicación de Depósitos", texto: "¿Los depósitos de archivo se encuentran alejados de fuentes de contaminación o peligro de inundación?", accion: "Evaluar la reubicación de los depósitos o adecuar barreras físicas contra humedad e inundaciones." },
      { id: "pres_2", item: "Espacio y Capacidad", texto: "¿El área y volumen destinado para los depósitos es suficiente para el crecimiento documental?", accion: "Proyectar la expansión de áreas físicas o implementar procesos de digitalización y depuración." },
      { id: "pres_3", item: "Materiales de Construcción", texto: "¿Pisos, muros y techos están construidos con materiales resistentes y de fácil limpieza?", accion: "Aplicar pinturas lavables ignífugas y recubrimientos antipolvo en pisos y paredes del depósito." },
      { id: "pres_4", item: "Capacidad de Carga", texto: "¿Las estructuras y placas soportan la carga mínima requerida por metro cuadrado (1200 kg/m²)?", accion: "Solicitar un dictamen técnico estructural y redistribuir el peso de las estanterías." },
      { id: "pres_5", item: "Diseño del Depósito", texto: "¿El depósito fue diseñado considerando la ventilación, seguridad y circulación de documentos?", accion: "Adecuar los flujos de aire, áreas de paso y acceso restringido al depósito de almacenamiento." },
      { id: "pres_6", item: "Separación de Áreas", texto: "¿Las áreas de trabajo técnico y consulta se encuentran separadas del área de almacenamiento?", accion: "Aislar la zona de depósitos de las oficinas de recepción, consulta y procesos técnicos." },
      { id: "pres_7", item: "Estantería Metálica", texto: "¿Las estanterías son metálicas, estables, no oxidables y fijadas adecuadamente?", accion: "Reemplazar mobiliario de madera por estantería metálica fosfatada y anclada a muros/pisos." },
      { id: "pres_8", item: "Aislamiento del Suelo", texto: "¿Las bandejas de estantería soportan el peso estándar y están elevadas del suelo (mínimo 10 cm)?", accion: "Ajustar el primer entrepaño de los estantes a una altura mínima de 10 a 15 cm respecto al piso." },
      { id: "pres_9", item: "Señalización de Depósitos", texto: "¿El mobiliario cuenta con un sistema de identificación visual y señalización de pasillos?", accion: "Demarcar y rotular pasillos, estantes y caras de módulos con nomenclatura clara." },
      { id: "pres_10", item: "Unidades Desacidificadas", texto: "¿Se utilizan cajas y carpetas desacidificadas o de materiales aptos para conservación?", accion: "Adquirir carpetas desacopladas/propileno y cajas de cartón neutro de referencia X100/X200/X300." },
      { id: "pres_11", item: "Estado de Conservación", texto: "¿Las unidades de conservación (cajas, carpetas, legajadores) están en buen estado físico?", accion: "Realizar reboxeo y sustitución de carpetas deterioradas o amarradas con ganchos oxidados." },
      { id: "pres_12", item: "Monitoreo Ambiental", texto: "¿Se realiza medición y registro constante de parámetros ambientales (temperatura y humedad)?", accion: "Adquirir e instalar un termohigrómetro con calibración vigente y llevar plantilla de registro diario." },
      { id: "pres_13", item: "Rangos Ambientales", texto: "¿Se mantienen los rangos de temperatura (15°C a 22°C) y humedad relativa (45% a 60%) adecuados?", accion: "Instalar sistemas de aire acondicionado o deshumidificadores para controlar el clima del área." },
      { id: "pres_14", item: "Iluminación y Radiación UV", texto: "¿Las áreas de almacenamiento cuentan con iluminación adecuada y libre de radiación UV directa?", accion: "Reemplazar bombillas de alta radiación por luces LED de luz fría y de baja intensidad." },
      { id: "pres_15", item: "Protección de Ventanales", texto: "¿Los ventanales o entradas de luz cuentan con filtros, cortinas o películas protectoras?", accion: "Instalar películas con filtro UV o persianas en las ventanas con exposición solar." },
      { id: "pres_16", item: "Limpieza e Higiene", texto: "¿Existe y se ejecuta un programa periódico de limpieza y desinfección de instalaciones?", accion: "Diseñar y ejecutar el Plan de Saneamiento e Higiene especializado para áreas de archivo." },
      { id: "pres_17", item: "Técnicas de Limpieza", texto: "¿La limpieza de estantes, cajas y carpetas se realiza con productos y técnicas no abrasivas?", accion: "Dotar al personal de aspiradoras con filtro HEPA, paños de microfibra y brochas de pelo suave." },
      { id: "pres_18", item: "Control de Plagas", texto: "¿Se efectúan controles de plagas, roedores e insectos de forma preventiva y periódica?", accion: "Contratar servicios de fumigación e inspección biológica no tóxica para papel." },
      { id: "pres_19", item: "Detección de Hongos/Biológicos", texto: "¿Se realiza inspección visual para la detección temprana de hongos, esporas o humedad?", accion: "Efectuar muestreos visuales periódicos y aislar el material afectado de inmediato." },
      { id: "pres_20", item: "Protección del Personal (EPP)", texto: "¿Existen protocolos de manipulación segura de documentos (uso de tapabocas, guantes, batas)?", accion: "Suministrar EPP (mascarillas N95, guantes de nitrilo, batas) y vigilar su uso obligatorio." },
      { id: "pres_21", item: "Plan de Conservación Preventiva", texto: "¿Se cuenta con un Plan de Conservación Preventiva formalmente aprobado?", accion: "Formular e implementar el Plan de Conservación Preventiva bajo los parámetros del AGN." },
      { id: "pres_22", item: "Extintores y Seguridad", texto: "¿Se dispone de extintores multipropósito en cantidad suficiente, visibles y con recarga vigente?", accion: "Instalar extintores Solkaflam / Co2 (aptos para papel) con cronograma de recarga activo." },
      { id: "pres_23", item: "Alarmas Contra Incendios", texto: "¿El depósito cuenta con sistemas automáticos o manuales de detección y alarma contra incendios?", accion: "Instalar sensores fotoeléctricos de humo y sirenas de alarma en las salas de depósito." },
      { id: "pres_24", item: "Rutas de Evacuación", texto: "¿Se tiene implementada la señalización de emergencia y rutas de evacuación en los depósitos?", accion: "Instalar señalética fotoluminiscente de evacuación y ubicar planos 'Usted está aquí'." },
      { id: "pres_25", item: "Plan de Prevención de Desastres", texto: "¿Se cuenta con un Plan de Prevención y Atención de Desastres específico para el archivo?", accion: "Aprobar el Plan de Salvaguarda y Prevención de Riesgos Enfocado a Patrimonio Documental." }
    ]
  }
];

const usuariosValidos = [
  { usuario: "admin", clave: "12345", nombre: "Administrador del Sistema", rol: "Administrador" },
  { usuario: "mperez", clave: "archiv2026", nombre: "María Pérez", rol: "Evaluadora Archivística" }
];

let aspectoActual = "aspectosAdministrativos";
let miGrafico = null;

// ==========================================
// NAVEGACIÓN CORREGIDA Y ROBUSTA
// ==========================================
function inicializarNavegacion() {
  const botones = document.querySelectorAll(".nav-btn");
  const paginas = document.querySelectorAll(".vista-page");
  const sidebar = document.getElementById("sidebar-menu");

  botones.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      
      // Quitar clase activa de todos
      botones.forEach((b) => b.classList.remove("active"));
      paginas.forEach((p) => p.classList.remove("active"));

      this.classList.add("active");

      const aspectoClave = this.getAttribute("data-aspecto");
      const targetId = this.getAttribute("data-target");

      if (aspectoClave) {
        aspectoActual = aspectoClave;
        const vistaDiag = document.getElementById("vista-diagnostico");
        if (vistaDiag) vistaDiag.classList.add("active");
        renderizarPreguntasPorAspecto(aspectoClave);
      } else if (targetId) {
        const paginaDestino = document.getElementById(targetId);
        if (paginaDestino) paginaDestino.classList.add("active");
      }

      // Si estamos en pantallas pequeñas, se oculta el menú lateral
      if (sidebar && window.innerWidth <= 768) {
        sidebar.classList.add("collapsed");
      }
    });
  });

  const btnToggle = document.getElementById("btn-toggle-menu");
  if (btnToggle && sidebar) {
    btnToggle.onclick = function () {
      sidebar.classList.toggle("collapsed");
    };
  }
}

function renderizarPreguntasPorAspecto(aspectoClave) {
  const contenedor = document.getElementById("contenedor-preguntas");
  const tituloAspecto = document.getElementById("titulo-aspecto-actual");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  const grupo = bancoPreguntas.find(item => item.categoriaClave === aspectoClave);

  if (grupo) {
    if (tituloAspecto) tituloAspecto.innerText = grupo.tituloCategoria;

    let htmlGrupo = "";
    grupo.preguntas.forEach((item, index) => {
      htmlGrupo += `
        <div style="background-color: #f8fafc; padding: 15px; border-radius: 6px; margin-bottom: 12px; border: 1px solid #e2e8f0;">
          <p style="font-size: 14px; font-weight: bold; margin-bottom: 10px; color: #0b2545;">${index + 1}. ${item.texto}</p>
          <div style="display: flex; gap: 25px; font-size: 13px;">
            <label style="cursor: pointer;"><input type="radio" name="${item.id}" value="si"> Sí</label>
            <label style="cursor: pointer;"><input type="radio" name="${item.id}" value="parcial"> Parcial</label>
            <label style="cursor: pointer;"><input type="radio" name="${item.id}" value="no" checked> No</label>
          </div>
        </div>
      `;
    });

    contenedor.innerHTML = htmlGrupo;
  }
}

function procesarTodasLasCategorias() {
  bancoPreguntas.forEach((grupo) => {
    let si = 0, no = 0, parcial = 0;
    
    grupo.preguntas.forEach((item) => {
      const seleccion = document.querySelector(`input[name="${item.id}"]:checked`);
      if (seleccion) {
        if (seleccion.value === "si") si++;
        else if (seleccion.value === "parcial") parcial++;
        else if (seleccion.value === "no") no++;
      } else {
        no++;
      }
    });

    if (typeof registrarCategoriaIndividual === "function") {
      registrarCategoriaIndividual(grupo.categoriaClave, si, no, parcial);
    }
  });

  actualizarInterfaz();
  renderizarTablaResultados();
}

function actualizarInterfaz() {
  if (typeof calcularResultadoGeneral !== "function") return;
  const global = calcularResultadoGeneral();

  const elemPorcentaje = document.getElementById("dash-porcentaje-global");
  const elemItems = document.getElementById("dash-items-total");
  const elemNivel = document.getElementById("dash-nivel-global");
  const elemCategorias = document.getElementById("dash-categorias-total");

  if (elemPorcentaje) elemPorcentaje.innerText = global.porcentajeGlobal + "%";
  if (elemItems) elemItems.innerText = global.totalItems;
  if (elemNivel) elemNivel.innerText = global.nivelGlobal;
  if (elemCategorias) elemCategorias.innerText = `${bancoPreguntas.length} de ${bancoPreguntas.length}`;

  const subtexto = document.getElementById("dash-estado-subtexto");
  if (subtexto) {
    if (global.porcentajeGlobal >= 90) {
      subtexto.innerText = "Nivel Óptimo";
      subtexto.style.color = "#8cc63f";
    } else if (global.porcentajeGlobal >= 70) {
      subtexto.innerText = "Nivel Satisfactorio";
      subtexto.style.color = "#2563eb";
    } else if (global.porcentajeGlobal >= 50) {
      subtexto.innerText = "Nivel Aceptable";
      subtexto.style.color = "#d97706";
    } else {
      subtexto.innerText = "Nivel Deficiente";
      subtexto.style.color = "#e11d48";
    }
  }

  actualizarGraficoBarras();
}

function actualizarGraficoBarras() {
  const canvasElement = document.getElementById("graficoDesempeno");
  if (!canvasElement || typeof diagnostico === "undefined" || typeof Chart === "undefined") return;

  const ctx = canvasElement.getContext("2d");

  const etiquetas = [];
  const porcentajes = [];
  const colores = [];

  bancoPreguntas.forEach((grupo) => {
    const cat = diagnostico.categorias[grupo.categoriaClave] || { si: 0, parcial: 0, no: 0, total: grupo.preguntas.length };
    const puntos = (cat.si * 1.0) + (cat.parcial * 0.5);
    const porcentaje = cat.total > 0 ? Math.round((puntos / cat.total) * 100) : 0;

    etiquetas.push(grupo.tituloCategoria);
    porcentajes.push(porcentaje);

    if (porcentaje >= 90) colores.push("#65a30d");
    else if (porcentaje >= 70) colores.push("#0284c7");
    else if (porcentaje >= 50) colores.push("#f59e0b");
    else colores.push("#dc2626");
  });

  if (miGrafico) {
    miGrafico.destroy();
  }

  miGrafico = new Chart(ctx, {
    type: "bar",
    data: {
      labels: etiquetas,
      datasets: [{
        label: "Cumplimiento (%)",
        data: porcentajes,
        backgroundColor: colores,
        borderRadius: 4,
        barThickness: 45
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, max: 100, ticks: { stepSize: 25, callback: v => v + "%" } },
        x: { grid: { display: false } }
      }
    }
  });
}

function renderizarTablaResultados() {
  const cuerpoTabla = document.getElementById("tabla-cuerpo-resultados");
  if (!cuerpoTabla || typeof diagnostico === "undefined") return;

  cuerpoTabla.innerHTML = "";

  bancoPreguntas.forEach((grupo) => {
    const cat = diagnostico.categorias[grupo.categoriaClave] || { si: 0, no: grupo.preguntas.length, parcial: 0, total: grupo.preguntas.length };
    const puntos = (cat.si * 1.0) + (cat.parcial * 0.5);
    const porcentaje = cat.total > 0 ? Math.round((puntos / cat.total) * 100) : 0;
    const nivel = typeof determinarNivel === "function" ? determinarNivel(porcentaje) : "Deficiente";

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td><b>${grupo.tituloCategoria}</b></td>
      <td style="color: #15803d; font-weight: bold;">${cat.si}</td>
      <td style="color: #b91c1c; font-weight: bold;">${cat.no}</td>
      <td style="color: #d97706; font-weight: bold;">${cat.parcial}</td>
      <td><b>${cat.total}</b></td>
      <td><b>${porcentaje}%</b></td>
      <td><b>${nivel}</b></td>
    `;
    cuerpoTabla.appendChild(fila);
  });
}

// INICIALIZACIÓN UNIFICADA DE EVENTOS
document.addEventListener("DOMContentLoaded", function () {
  inicializarNavegacion();
  renderizarPreguntasPorAspecto(aspectoActual);

  const formLogin = document.getElementById("form-login");
  const loginError = document.getElementById("login-error");

  if (formLogin) {
    formLogin.onsubmit = function (e) {
      e.preventDefault();
      
      const usuarioInput = document.getElementById("login-usuario").value.trim();
      const passwordInput = document.getElementById("login-password").value.trim();

      const usuarioEncontrado = usuariosValidos.find(
        u => u.usuario === usuarioInput && u.clave === passwordInput
      );

      if (usuarioEncontrado) {
        if (loginError) loginError.classList.add("d-none");

        const displayUser = document.getElementById("display-user-name");
        const displayRole = document.getElementById("display-user-username");
        if (displayUser) displayUser.innerText = usuarioEncontrado.nombre;
        if (displayRole) displayRole.innerText = "Rol: " + usuarioEncontrado.rol;

        document.getElementById("vista-login")?.classList.add("d-none");
        document.getElementById("app-header")?.classList.remove("d-none");
        document.getElementById("app-main")?.classList.remove("d-none");

        procesarTodasLasCategorias();
      } else {
        if (loginError) loginError.classList.remove("d-none");
      }
    };
  }

  const btnEntidad = document.getElementById("btn-guardar-entidad");
  if (btnEntidad) {
    btnEntidad.onclick = function () {
      const razonSocial = document.getElementById("ent-razon")?.value;
      if (razonSocial && document.getElementById("nombre-entidad")) {
        document.getElementById("nombre-entidad").value = razonSocial;
      }
      alert("¡Información de la entidad guardada exitosamente!");
    };
  }
});
