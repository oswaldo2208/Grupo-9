document.addEventListener('DOMContentLoaded', () => {
    const tipoEmpresaSelect = document.getElementById('tipoEmpresa');
    const camposPublica = document.getElementById('camposPublica');
    const camposPrivada = document.getElementById('camposPrivada');
    const tutorAcademicoSelect = document.getElementById('tutorAcademico');
    const sugerenciaTutor = document.getElementById('sugerenciaTutor');
    const asignacionForm = document.getElementById('asignacionForm');
    const tablaBody = document.getElementById('asignacionesTableBody');
    const notifCounter = document.getElementById('notifCounter');

    let asignaciones = [];

    // 1. MANIPULACIÓN DINÁMICA DEL DOM (Event Listener 'change')
    tipoEmpresaSelect.addEventListener('change', (e) => {
        const tipo = e.target.value;

        // Ocultar ambos por defecto al cambiar
        camposPublica.classList.add('hidden');
        camposPrivada.classList.add('hidden');

        // Limpiar inputs
        document.getElementById('departamentoPublico').value = '';
        document.getElementById('rucPrivada').value = '';

        // Mostrar según selección
        if (tipo === 'publica') {
            camposPublica.classList.remove('hidden');
            document.getElementById('departamentoPublico').required = true;
            document.getElementById('rucPrivada').required = false;
        } else if (tipo === 'privada') {
            camposPrivada.classList.remove('hidden');
            document.getElementById('departamentoPublico').required = false;
            document.getElementById('rucPrivada').required = true;
        }
    });

    // 2. ALGORITMO DE EMPAREJAMIENTO DE TUTORES (Sugerencia visual)
    const tutoresDisponibles = [
        { id: 1, nombre: "Ing. Juan Piguave", cargaActiva: 5 },
        { id: 2, nombre: "Msc. Rosa Intriago", cargaActiva: 2 }, // El de menor carga
        { id: 3, nombre: "PhD. Mario Ruiz", cargaActiva: 8 }
    ];

    function cargarTutores() {
        tutorAcademicoSelect.innerHTML = '<option value="" disabled selected>Seleccione un tutor académico</option>';
        
        // Encontrar al que tiene menor carga (Algoritmo de sugerencia)
        const tutorRecomendado = tutoresDisponibles.reduce((prev, curr) => (prev.cargaActiva < curr.cargaActiva) ? prev : curr);

        tutoresDisponibles.forEach(tutor => {
            const option = document.createElement('option');
            option.value = tutor.nombre;
            option.textContent = `${tutor.nombre} (Carga: ${tutor.cargaActiva} estudiantes)`;
            
            tutorAcademicoSelect.appendChild(option);
        });

        // Sugerencia visual en pantalla
        sugerenciaTutor.textContent = `💡 Sugerencia del sistema: Seleccione a ${tutorRecomendado.nombre} por tener la menor carga horaria activa.`;
        sugerenciaTutor.style.color = '#10b981'; // Verde de secondary-color
        sugerenciaTutor.style.fontWeight = 'bold';
    }
    
    // Llamar la función al inicio
    cargarTutores();

    // 3. SIMULACIÓN DE NOTIFICACIONES (Guardar registro local y contador visual)
    let notificaciones = parseInt(localStorage.getItem('notificacionesAdmin')) || 0;
    actualizarContador(notificaciones);

    function actualizarContador(valor) {
        notifCounter.textContent = valor;
        if(valor > 0) {
            notifCounter.classList.add('pulse');
        }
    }

    function agregarNotificacion() {
        notificaciones++;
        localStorage.setItem('notificacionesAdmin', notificaciones);
        actualizarContador(notificaciones);
    }

    // LÓGICA CRUD BÁSICA (Crear y Leer)
    asignacionForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const estudiante = document.getElementById('estudianteSelect').value;
        const tipo = tipoEmpresaSelect.value;
        const tutorAca = document.getElementById('tutorAcademico').value;
        const tutorExt = document.getElementById('tutorExterno').value;

        let empresaNombre = tipo === 'publica' 
            ? "Pública: " + document.getElementById('departamentoPublico').value
            : "Privada (RUC): " + document.getElementById('rucPrivada').value;

        const nuevaAsignacion = {
            id: Date.now(),
            estudiante,
            empresaNombre,
            tutorAca,
            tutorExt
        };

        // Guardar (Create)
        asignaciones.push(nuevaAsignacion);
        
        // Actualizar vista (Read)
        actualizarTabla();

        // Restaurar estado inicial del DOM
        asignacionForm.reset();
        camposPublica.classList.add('hidden');
        camposPrivada.classList.add('hidden');
        
        document.getElementById('departamentoPublico').required = false;
        document.getElementById('rucPrivada').required = false;

        // Disparar la notificación interna
        agregarNotificacion();
        alert(`¡Asignación guardada con éxito! Se ha generado 1 notificación en el sistema.`);
    });

    function actualizarTabla() {
        tablaBody.innerHTML = ''; 

        asignaciones.forEach(asig => {
            const tr = document.createElement('tr');
            
            tr.innerHTML = `
                <td>${asig.estudiante}</td>
                <td>${asig.empresaNombre}</td>
                <td>${asig.tutorAca}</td>
                <td>${asig.tutorExt}</td>
                <td>
                    <button type="button" class="btn-edit" onclick="editarAsig(${asig.id})">Editar</button>
                    <button type="button" class="btn-delete" onclick="eliminarAsig(${asig.id})">Eliminar</button>
                </td>
            `;
            
            tablaBody.appendChild(tr);
        });
    }
});

// Funciones globales CRUD para el segundo parcial
window.editarAsig = function(id) {
    alert('📝 Funcionalidad de Actualizar asignación se implementará en el 2do parcial.\nID: ' + id);
};

window.eliminarAsig = function(id) {
    alert('🗑️ Funcionalidad de Eliminar asignación se implementará en el 2do parcial.\nID: ' + id);
};
