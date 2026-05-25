document.addEventListener('DOMContentLoaded', () => {
    const btnAbrirModal = document.getElementById('btnAbrirModal');
    const modal = document.getElementById('modalConvenio');
    const closeModal = document.querySelector('.close-modal');
    const convenioForm = document.getElementById('convenioForm');
    const tablaBody = document.getElementById('conveniosTableBody');
    const modalTitle = document.getElementById('modalTitle');
    const docActual = document.getElementById('docActual');

    // Inicializar datos simulados si está vacío
    if (!localStorage.getItem('conveniosDB')) {
        const datosIniciales = [
            { id: 1, empresa: "Banco Pichincha", fechaExp: "2026-12-31", archivo: "convenio_pichincha.pdf" },
            { id: 2, empresa: "Corporación Favorita", fechaExp: "2026-05-30", archivo: "acuerdo_favorita.docx" }, // Por vencer
            { id: 3, empresa: "Tech Startups SA", fechaExp: "2025-01-01", archivo: "tech_startup.pdf" } // Expirado
        ];
        guardarConvenios(datosIniciales);
    }

    // CRUD: Leer
    function obtenerConvenios() {
        return JSON.parse(localStorage.getItem('conveniosDB')) || [];
    }

    function guardarConvenios(convenios) {
        localStorage.setItem('conveniosDB', JSON.stringify(convenios));
    }

    // LÓGICA DE ESTADOS AUTOMÁTICA
    function calcularEstado(fechaExp) {
        const hoy = new Date();
        const expiracion = new Date(fechaExp);
        
        // Normalizar horas para comparar solo fechas
        hoy.setHours(0, 0, 0, 0);
        expiracion.setHours(0, 0, 0, 0);

        const diffTiempo = expiracion.getTime() - hoy.getTime();
        const diffDias = Math.ceil(diffTiempo / (1000 * 3600 * 24));

        if (diffDias < 0) {
            return { texto: "Expirado", clase: "estado-expirado" };
        } else if (diffDias <= 30) {
            return { texto: "Por vencer", clase: "estado-alerta" };
        } else {
            return { texto: "Vigente", clase: "estado-vigente" };
        }
    }

    function actualizarTabla() {
        const convenios = obtenerConvenios();
        tablaBody.innerHTML = '';

        if(convenios.length === 0) {
            tablaBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No hay convenios registrados.</td></tr>';
            return;
        }

        // Ordenar por fecha de expiración
        convenios.sort((a, b) => new Date(a.fechaExp) - new Date(b.fechaExp));

        convenios.forEach(conv => {
            const estado = calcularEstado(conv.fechaExp);
            const tr = document.createElement('tr');
            
            tr.innerHTML = `
                <td>${conv.empresa}</td>
                <td>${conv.fechaExp}</td>
                <td>📄 ${conv.archivo || 'Sin adjunto'}</td>
                <td><span class="badge-estado ${estado.clase}">${estado.texto}</span></td>
                <td>
                    <button type="button" class="btn-edit" onclick="editarConvenio(${conv.id})">Editar</button>
                    <button type="button" class="btn-delete" onclick="eliminarConvenio(${conv.id})">Eliminar</button>
                </td>
            `;
            tablaBody.appendChild(tr);
        });
    }

    // Inicializar vista
    actualizarTabla();

    // Modal Events
    btnAbrirModal.addEventListener('click', () => {
        convenioForm.reset();
        document.getElementById('convenioId').value = '';
        docActual.textContent = '';
        modalTitle.textContent = 'Agregar Nuevo Convenio';
        modal.classList.remove('hidden');
    });

    closeModal.addEventListener('click', () => modal.classList.add('hidden'));

    // Cerrar modal si se hace clic fuera del contenido
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // CRUD: Crear y Actualizar
    convenioForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const idInput = document.getElementById('convenioId').value;
        const empresa = document.getElementById('empresaNombre').value;
        const fechaExp = document.getElementById('fechaExpiracion').value;
        const fileInput = document.getElementById('documentoAdjunto');
        
        let convenios = obtenerConvenios();
        let archivo = "";

        if (idInput) { // Actualizar (Update)
            const index = convenios.findIndex(c => c.id == idInput);
            if(index !== -1) {
                // Si sube un nuevo archivo, usar ese, sino mantener el viejo
                archivo = fileInput.files.length > 0 ? fileInput.files[0].name : convenios[index].archivo;
                convenios[index] = { ...convenios[index], empresa, fechaExp, archivo };
                alert("Convenio actualizado correctamente.");
            }
        } else { // Crear (Create)
            archivo = fileInput.files.length > 0 ? fileInput.files[0].name : "Documento_Pendiente.pdf";
            const nuevoConvenio = {
                id: Date.now(),
                empresa,
                fechaExp,
                archivo
            };
            convenios.push(nuevoConvenio);
            alert("Convenio creado exitosamente.");
        }

        guardarConvenios(convenios);
        actualizarTabla();
        modal.classList.add('hidden');
    });

    // CRUD: Eliminar (Delete)
    window.eliminarConvenio = function(id) {
        if(confirm("¿Estás seguro de eliminar este convenio de forma permanente?")) {
            let convenios = obtenerConvenios();
            convenios = convenios.filter(c => c.id != id);
            guardarConvenios(convenios);
            actualizarTabla();
        }
    };

    // Preparar Formulario para Actualizar
    window.editarConvenio = function(id) {
        const convenios = obtenerConvenios();
        const convenio = convenios.find(c => c.id == id);
        if(convenio) {
            document.getElementById('convenioId').value = convenio.id;
            document.getElementById('empresaNombre').value = convenio.empresa;
            document.getElementById('fechaExpiracion').value = convenio.fechaExp;
            
            // Mostrar archivo actual
            docActual.textContent = `Archivo actual: ${convenio.archivo} (Sube uno nuevo para reemplazarlo)`;
            
            modalTitle.textContent = 'Editar Convenio';
            modal.classList.remove('hidden');
        }
    };
});
