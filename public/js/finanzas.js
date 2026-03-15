
function formatearMoneda(valor) {
    return new Intl.NumberFormat('es-CO', { 
        style: 'currency', 
        currency: 'COP', 
        minimumFractionDigits: 0 
    }).format(valor);
}

// Lógica de fetch y render
async function cargarFinanzas() {
    const tbody = document.querySelector("#tablaFinanzas tbody");
    tbody.innerHTML = "";
    const errorElem = document.getElementById("errorFinanzas");

    try {
        const res = await fetch("/finanzas");
        if (!res.ok) throw new Error("Error al obtener finanzas");
        const data = await res.json();

        data.forEach(f => {
            const fila = document.createElement("tr");
            fila.innerHTML = `<td>${f.id}</td>
                              <td>${f.descripcion}</td>
                              <td>${formatearMoneda(f.monto)}</td>`;
            tbody.appendChild(fila);
        });

        errorElem.textContent = "";
    } catch (err) {
        errorElem.textContent = err.message;
    }
}

document.getElementById("btnFinanzas").addEventListener("click", cargarFinanzas);