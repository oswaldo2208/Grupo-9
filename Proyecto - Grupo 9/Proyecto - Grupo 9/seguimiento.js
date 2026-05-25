document.addEventListener('DOMContentLoaded', () => {
    const bitacoraForm = document.getElementById('bitacoraForm');
    const horasInput = document.getElementById('horas');
    const totalHorasDisplay = document.getElementById('totalHorasDisplay');
    const tablaBody = document.getElementById('actividadesTableBody');
    const btnGenerarJSON = document.getElementById('btnGenerarJSON');
    const jsonOutput = document.getElementById('jsonOutput');

    // Array para almacenar las actividades (simulando la Base de Datos para el CRUD)
    let actividades = [];

    // LÓGICA JS 1: Formulario interactivo en tiempo real
    // Event listener 'input' para sumar horas ingresadas automáticamente sin esperar a guardar
    horasInput.addEventListener('input', (e) => {
        // Obtenemos el valor que se está escribiendo, o 0 si está vacío
        const horasIngresadas = parseFloat(e.target.value) || 0;
        
        // Calculamos el total de las actividades que ya estaban guardadas
        const horasGuardadas = actividades.reduce((total, act) => total + parseFloat(act.horas), 0);
        
        // Sumamos ambas y actualizamos el DOM en tiempo real
        totalHorasDisplay.textContent = horasGuardadas + horasIngresadas;
    });

    // LÓGICA CRUD: Crear (Create)
    bitacoraForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const fecha = document.getElementById('fecha').value;
        const descripcion = document.getElementById('descripcion').value;
        const horas = parseFloat(horasInput.value) || 0;

        // Crear objeto de la nueva actividad
        const nuevaActividad = {
            id: Date.now(), // ID único temporal
            fecha: fecha,
            descripcion: descripcion,
            horas: horas
        };

        // Guardar en el array (Create)
        actividades.push(nuevaActividad);

        // Actualizar tabla (Read)
        actualizarTabla();

        // Limpiar el formulario
        bitacoraForm.reset();
        
        // Al limpiar, el input vuelve a estar vacío, así que mostramos solo las guardadas
        const horasGuardadas = actividades.reduce((total, act) => total + parseFloat(act.horas), 0);
        totalHorasDisplay.textContent = horasGuardadas;
        
        // Ocultar el JSON si estaba abierto, ya que los datos cambiaron
        jsonOutput.classList.add('hidden');
    });

    // LÓGICA CRUD: Leer (Read)
    function actualizarTabla() {
        tablaBody.innerHTML = ''; // Limpiar el contenido actual para reconstruirlo

        actividades.forEach(actividad => {
            const tr = document.createElement('tr');
            
            tr.innerHTML = `
                <td>${actividad.fecha}</td>
                <td>${actividad.descripcion}</td>
                <td>${actividad.horas}</td>
                <td>
                    <button type="button" class="btn-edit" onclick="editarActividad(${actividad.id})">Editar</button>
                    <button type="button" class="btn-delete" onclick="eliminarActividad(${actividad.id})">Eliminar</button>
                </td>
            `;
            
            tablaBody.appendChild(tr);
        });
    }

    // LÓGICA JS 2: Agrupar actividades y generar estructura JSON limpia
    btnGenerarJSON.addEventListener('click', () => {
        if (actividades.length === 0) {
            alert("No hay actividades registradas para generar el reporte.");
            return;
        }

        // Estructura JSON limpia que preparará el terreno para los gráficos
        const reporteProgreso = {
            estudiante: "Matews Narvaez",
            modulo: "Seguimiento & Eventos",
            totalHorasAcumuladas: actividades.reduce((total, act) => total + parseFloat(act.horas), 0),
            totalActividades: actividades.length,
            fechaReporte: new Date().toISOString().split('T')[0],
            detalleActividades: actividades.map(act => ({
                fechaRegistro: act.fecha,
                tareaRealizada: act.descripcion,
                tiempoInvertido: act.horas
            }))
        };

        // Mostrar en pantalla el JSON formateado
        jsonOutput.textContent = JSON.stringify(reporteProgreso, null, 4);
        jsonOutput.classList.remove('hidden');
    });
});

// Funciones placeholder para Actualizar y Eliminar (CRUD - Segundo Parcial)
window.editarActividad = function(id) {
    alert('📝 Funcionalidad de Actualizar (Update) se conectará a la BD en el segundo parcial.\nID de Actividad: ' + id);
};

window.eliminarActividad = function(id) {
    alert('🗑️ Funcionalidad de Eliminar (Delete) se conectará a la BD en el segundo parcial.\nID de Actividad: ' + id);
};
