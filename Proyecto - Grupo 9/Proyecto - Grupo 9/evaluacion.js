document.addEventListener('DOMContentLoaded', () => {
    const inputsPuntaje = document.querySelectorAll('.puntaje-input');
    const promedioDisplay = document.getElementById('promedioDisplay');
    const evaluacionMain = document.getElementById('evaluacionMain');
    const btnCerrarProceso = document.getElementById('btnCerrarProceso');
    const btnDescargarCertificado = document.getElementById('btnDescargarCertificado');
    
    // Vista de impresión
    const certificadoView = document.getElementById('certificadoView');
    const noPrintSection = document.getElementById('no-print');
    const certNombre = document.getElementById('certNombre');
    const certNota = document.getElementById('certNota');
    const certEstado = document.getElementById('certEstado');

    let promedioActual = 0;

    // Calcular promedio al instante
    function calcularPromedio() {
        let suma = 0;
        inputsPuntaje.forEach(input => {
            // Validar límites
            let val = parseFloat(input.value) || 0;
            if(val > 10) { val = 10; input.value = 10; }
            if(val < 0) { val = 0; input.value = 0; }
            suma += val;
        });
        
        promedioActual = suma / inputsPuntaje.length;
        promedioDisplay.textContent = promedioActual.toFixed(2);

        // Pintar interfaz (Verde aprobado >= 7, Rojo reprobado < 7)
        if (promedioActual >= 7) {
            evaluacionMain.style.border = "4px solid var(--secondary-color)"; // Verde
            evaluacionMain.style.backgroundColor = "#ecfdf5";
            promedioDisplay.style.color = "var(--secondary-color)";
        } else {
            evaluacionMain.style.border = "4px solid var(--danger-color)"; // Rojo
            evaluacionMain.style.backgroundColor = "#fef2f2";
            promedioDisplay.style.color = "var(--danger-color)";
        }
    }

    // Escuchar cambios en los inputs en tiempo real (Evento 'input')
    inputsPuntaje.forEach(input => {
        input.addEventListener('input', calcularPromedio);
    });

    // Botón de Cierre de Proceso
    btnCerrarProceso.addEventListener('click', () => {
        if(confirm(`¿Desea cerrar el proceso de evaluación con un promedio final de ${promedioActual.toFixed(2)}?`)) {
            // Deshabilitar inputs
            inputsPuntaje.forEach(input => input.disabled = true);
            document.getElementById('evalEstudiante').disabled = true;
            btnCerrarProceso.disabled = true;
            
            // Habilitar descarga
            btnDescargarCertificado.disabled = false;
            btnDescargarCertificado.style.backgroundColor = 'var(--primary-color)';
            
            alert("Proceso cerrado exitosamente. Ya puede descargar el certificado.");
        }
    });

    // Botón de Descargar Certificado (Simulación Asíncrona)
    btnDescargarCertificado.addEventListener('click', () => {
        const textoOriginal = btnDescargarCertificado.textContent;
        btnDescargarCertificado.textContent = "Generando PDF...";
        
        // Simulación de petición asíncrona con setTimeout
        setTimeout(() => {
            // Obtener el texto del estudiante seleccionado (sin el value, el texto completo)
            const selectEstudiante = document.getElementById('evalEstudiante');
            const nombreEstudiante = selectEstudiante.options[selectEstudiante.selectedIndex].text.split(' - ')[0];
            
            // Llenar datos dinámicos en el certificado
            certNombre.textContent = nombreEstudiante;
            certNota.textContent = `${promedioActual.toFixed(2)} / 10.00`;
            
            if(promedioActual >= 7) {
                certEstado.textContent = "ESTADO: APROBADO";
                certEstado.style.color = "#059669";
            } else {
                certEstado.textContent = "ESTADO: REPROBADO";
                certEstado.style.color = "#dc2626";
            }

            // Preparar la vista para impresión: Ocultar el panel, mostrar certificado
            noPrintSection.classList.add('hidden');
            certificadoView.classList.remove('hidden');

            // Llamar a la ventana de impresión nativa del navegador
            window.print();

            // Restaurar la vista normal después de interactuar con la ventana de impresión
            setTimeout(() => {
                noPrintSection.classList.remove('hidden');
                certificadoView.classList.add('hidden');
                btnDescargarCertificado.textContent = textoOriginal;
            }, 1000);
            
        }, 1500); // 1.5 segundos de retraso asíncrono
    });
});
