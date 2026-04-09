const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("btn");

mensaje.textContent = "JavaScript del navegador funcionando.";

let clicks = 0;
boton.addEventListener("click", () => {
  clicks += 1;
  mensaje.textContent = `Clicks: ${clicks}`;
});
