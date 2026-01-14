let mensaje = document.getElementById("mensaje");
if (mensaje) {
    let nombre = prompt("Ingresa tu nombre:");
    if (nombre === null || nombre.trim() === "") {
        mensaje.innerHTML = "Bienvenido visitante";
    } else {
        mensaje.innerHTML = "Bienvenido " + nombre;
        localStorage.setItem("usuario", nombre);
    }
    setTimeout(function() {
        window.location.assign("principal.html");
    }, 5000);
}
function mostrarPagina(num) {
    let paginas = document.querySelectorAll(".pagina");
    paginas.forEach(p => p.classList.remove("activa"));
    document.getElementById("pag" + num).classList.add("activa");
}
function volverBienvenida() {
    window.location.href = "index.html";
}
function mostrarPagina(num) {
    let paginas = document.querySelectorAll(".pagina");
    paginas.forEach(p => p.classList.remove("activa"));
    document.getElementById("pag" + num).classList.add("activa");
}