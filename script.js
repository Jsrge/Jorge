const form = document.getElementById("clienteForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(form));

  try {
    const res = await fetch("/guardar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();
    alert(result.mensaje);
    form.reset();

  } catch (err) {
    alert("Error al conectar con el servidor.");
    console.error(err);
  }
});
