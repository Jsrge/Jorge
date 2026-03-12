const SUPABASE_URL = "https://wedyynmgttfrybxmbwjs.supabase.co";
const SUPABASE_KEY = "sb_publishable_m7lMYgpRpQxVvnDLoOf7Bw_C-Hh1OhU";

const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const form = document.getElementById("clienteForm");
const btnGuardar = document.getElementById("btnGuardar");
const mensaje = document.getElementById("mensaje");

function mostrarMensaje(texto, tipo = "ok") {
  mensaje.textContent = texto;
  mensaje.className = `mensaje-estado ${tipo}`;
}

function limpiarMensaje() {
  mensaje.textContent = "";
  mensaje.className = "mensaje-estado";
}

function toNumber(value) {
  if (value === "" || value === null || value === undefined) return null;
  const n = Number(value);
  return Number.isNaN(n) ? null : n;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  limpiarMensaje();

  const data = Object.fromEntries(new FormData(form));

  const cliente = {
    cliente_nombre: data.clienteNombre || null,
    administrador: data.administrador || null,
    cliente_id: data.clienteID || null,
    fecha: data.fecha || null,

    nombre: data.nombre || null,
    telefono: data.telefono || null,
    telefono_alt: data.telefonoAlt || null,
    email: data.email || null,
    seguro_social: data.seguroSocial || null,
    fecha_nacimiento: data.nacimiento || null,

    direccion_postal: data.direccionPostal || null,
    direccion_trabajo: data.direccionTrabajo || null,

    pago_a: data.pagoA || null,
    numero_recibo: data.numeroRecibo || null,
    metodo_pago: data.metodoPago || null,
    fecha_pago: data.fechaPago || null,
    importe_pagado: toNumber(data.importePagado),

    saldo_cuenta: toNumber(data.saldoCuenta),
    este_pago: toNumber(data.estePago),
    saldo_adeudado: toNumber(data.saldoAdeudado),

    periodo_desde: data.periodoDesde || null,
    periodo_hasta: data.periodoHasta || null,
    notas: data.notas || null
  };

  try {
    btnGuardar.disabled = true;
    btnGuardar.textContent = "Guardando...";

    const { error } = await client
      .from("clientes")
      .insert([cliente]);

    if (error) {
      console.error("Error de Supabase:", error);
      mostrarMensaje("No se pudo guardar el cliente.", "error");
      return;
    }

    mostrarMensaje("Cliente guardado correctamente.", "ok");
    form.reset();
  } catch (err) {
    console.error("Error de conexión:", err);
    mostrarMensaje("Error al conectar con Supabase.", "error");
  } finally {
    btnGuardar.disabled = false;
    btnGuardar.textContent = "Guardar Cliente";
  }
});