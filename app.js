const form = document.getElementById("form-gasto");
const listaGastos = document.getElementById("lista-gastos");
const totalGastos = document.getElementById("total-gastado");

// 1. Cargamos lo que haya guardado en localStorage o empezamos con una lista vacía
let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const descripcion = document.getElementById("descripcion").value;  
    const monto = parseFloat(document.getElementById("monto").value);
    const fecha = document.getElementById("fecha").value;
    
    const selectCat = document.getElementById("categoria");
    const categoria = selectCat.options[selectCat.selectedIndex].text;

    // 2. Creamos un objeto con un ID único (usando la hora exacta en milisegundos)
    const nuevoGasto = {
        id: Date.now(),
        descripcion: descripcion,
        monto: monto,
        categoria: categoria,
        fecha: fecha
    };

    // 3. Metemos el objeto a nuestra lista, guardamos y dibujamos de nuevo
    gastos.push(nuevoGasto);
    guardarYActualizar();
    
    form.reset();
});

// 4. Función para eliminar un gasto usando su ID único
function eliminarGasto(id) {
    // Filtramos la lista dejando todos los gastos MENOS el que tenga ese ID
    gastos = gastos.filter(gasto => gasto.id !== id);
    guardarYActualizar();
}

// 5. Guarda en localStorage y vuelve a dibujar la pantalla
function guardarYActualizar() {
    localStorage.setItem("gastos", JSON.stringify(gastos));
    renderizarGastos();
}

function renderizarGastos() {
    listaGastos.innerHTML = ""; // Limpiamos la pantalla antes de volver a pintar
    let total = 0;

    gastos.forEach(gasto => {
        total += gasto.monto;

        listaGastos.innerHTML += `
            <article class="item-gasto">
                <div>
                    <h3>${gasto.descripcion}</h3>
                    <span class="badge">${gasto.categoria}</span>
                    <small>${gasto.fecha}</small>
                </div>
                <div class="acciones-gasto">
                    <strong>$ ${gasto.monto.toLocaleString("es-CO")}</strong>
                    <button type="button" class="btn-eliminar" onclick="eliminarGasto(${gasto.id})">X</button>
                </div>
            </article>
        `;
    });

    totalGastos.textContent = `$ ${total.toLocaleString("es-CO")}`;
}

// 6. Al abrir o recargar la página, dibujamos lo que estaba guardado
renderizarGastos();
