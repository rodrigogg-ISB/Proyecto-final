// Obtener los nuevos elementos del HTML
const equipo = document.getElementById("equipo");
const responsable = document.getElementById("responsable");
const fecha = document.getElementById("fecha");
const lugar = document.getElementById("lugar");
const variable = document.getElementById("variable");
const hallazgo = document.getElementById("hallazgo");
const observaciones = document.getElementById("observaciones");

const salida = document.getElementById("salida");
const btnGuardar = document.getElementById("btnGuardar");
const btnConsultar = document.getElementById("btnConsultar");

// Empaquetar los datos
function obtenerDatos() {
    return {
        equipo: equipo.value,
        responsable: responsable.value,
        fecha: fecha.value,
        lugar: lugar.value,
        variable: variable.value,
        hallazgo: hallazgo.value,
        observaciones: observaciones.value
    };
}

// Botón de Guardar
btnGuardar.addEventListener("click", async () => {
    
    // VALIDACIÓN DE CAMPOS OBLIGATORIOS (Requisito de Expociencias)
    if (!equipo.value || !responsable.value || !fecha.value || !hallazgo.value) {
        alert("⚠️ Por favor, llena los campos obligatorios (*).");
        return; // Detiene el código para no guardar datos vacíos
    }

    const datos = obtenerDatos();

    try {
        await addDoc(collection(db, "bitacoras"), datos);
        alert("✅ Registro de investigación guardado en la nube.");
        
        // Limpiar el formulario después de guardar
        document.getElementById("formularioBitacora").reset();
    } catch (e) {
        alert("Error de conexión");
        console.log(e);
    }
});

// Botón de Consultar
btnConsultar.addEventListener("click", async () => {
    salida.innerHTML = "<p>Cargando historial de registros...</p>";

    try {
        const querySnapshot = await getDocs(collection(db, "bitacoras"));
        salida.innerHTML = ""; // Limpiar el texto de carga

        if (querySnapshot.empty) {
            salida.innerHTML = "<p>Aún no hay registros en la base de datos.</p>";
            return;
        }

        querySnapshot.forEach((doc) => {
            const d = doc.data();

            // En lugar de texto plano, construimos tarjetas (Cards) HTML para cada registro
            const tarjeta = document.createElement("div");
            tarjeta.className = "tarjeta";
            tarjeta.innerHTML = `
                <h3>Proyecto: ${d.equipo}</h3>
                <p><strong>Responsable:</strong> ${d.responsable} | <strong>Fecha:</strong> ${d.fecha}</p>
                <p><strong>Lugar de observación:</strong> ${d.lugar}</p>
                <p><strong>Variable evaluada:</strong> ${d.variable}</p>
                <p><strong>Hallazgos:</strong> ${d.hallazgo}</p>
                <p><strong>Observaciones:</strong> ${d.observaciones}</p>
            `;
            
            // Agregar la tarjeta a la sección de salida
            salida.appendChild(tarjeta);
        });
    } catch (e) {
        alert("Error al cargar la base de datos");
        console.log(e);
    }
});