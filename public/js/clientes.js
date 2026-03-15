
async function cargarClientes() {
    const lista = document.getElementById("listaClientes");
    lista.innerHTML = "";
    const errorElem = document.getElementById("errorClientes");

    try {
        const res = await fetch("/clientes");
        if(!res.ok) throw new Error("Error al obtener clientes");
        const data = await res.json();
        data.forEach(c => {
            const li = document.createElement("li");
            li.textContent = `${c.nombre} - ${c.email}`;
            lista.appendChild(li);
        });
        errorElem.textContent = "";
    } catch (err) {
        errorElem.textContent = err.message;
    }
}

// Llamar cada vez que se muestre la sección
document.getElementById("btnClientes").addEventListener("click", cargarClientes);