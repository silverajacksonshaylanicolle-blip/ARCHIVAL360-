// Objeto global de diagnóstico con las categorías inicializadas
const diagnostico = {
  categorias: {
    aspectosAdministrativos: { si: 0, no: 25, parcial: 0, total: 25 },
    instrumentosArchivisticos: { si: 0, no: 25, parcial: 0, total: 25 },
    preservacionConservacion: { si: 0, no: 25, parcial: 0, total: 25 }
  }
};

/**
 * Registra o actualiza el conteo de una categoría específica
 */
function registrarCategoriaIndividual(claveCategoria, si, no, parcial) {
  if (diagnostico.categorias[claveCategoria]) {
    diagnostico.categorias[claveCategoria].si = si;
    diagnostico.categorias[claveCategoria].no = no;
    diagnostico.categorias[claveCategoria].parcial = parcial;
    diagnostico.categorias[claveCategoria].total = si + no + parcial;
  }
}

/**
 * Calcula el cumplimiento porcentual y nivel global del diagnóstico
 */
function calcularResultadoGeneral() {
  let puntosTotales = 0;
  let maxPuntosPosibles = 0;
  let totalPreguntas = 0;

  for (const clave in diagnostico.categorias) {
    const cat = diagnostico.categorias[clave];
    puntosTotales += (cat.si * 1.0) + (cat.parcial * 0.5);
    maxPuntosPosibles += cat.total;
    totalPreguntas += cat.total;
  }

  const porcentajeGlobal = maxPuntosPosibles > 0 
    ? Math.round((puntosTotales / maxPuntosPosibles) * 100) 
    : 0;

  const nivelGlobal = determinarNivel(porcentajeGlobal);

  return {
    porcentajeGlobal: porcentajeGlobal,
    nivelGlobal: nivelGlobal,
    totalItems: totalPreguntas
  };
}

/**
 * Determina la escala del nivel de cumplimiento
 */
function determinarNivel(porcentaje) {
  const p = Number(porcentaje);
  if (p >= 90) return "Óptimo";
  if (p >= 70) return "Satisfactorio";
  if (p >= 50) return "Aceptable";
  return "Deficiente";
}
