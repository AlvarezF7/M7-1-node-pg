// maneja los eventos de los botones
const btnClientes = document.getElementById("btnClientes");
const btnFinanzas = document.getElementById("btnFinanzas");

btnClientes.addEventListener("click", () => {
    document.getElementById("clientesDiv").style.display = "block";
    document.getElementById("finanzasDiv").style.display = "none";
});

btnFinanzas.addEventListener("click", () => {
    document.getElementById("finanzasDiv").style.display = "block";
    document.getElementById("clientesDiv").style.display = "none";
});