// ====================================================================
// PROYECTO: Sistema de Control Clínico - Veterinaria Huellitas (AAT1)
// Estudiante: Carlos Ovidio García Ramírez
// Instructor: Ing. Guilmar Urizar - Intecap CQH
// ====================================================================

'use strict'; // Activación obligatoria para prevenir el uso de variables no declaradas

$(document).ready(function() {
    
    // ================================================================
    // 1. CONSTANTES (Uso estricto de const - Mínimo 3)
    // ================================================================
    const IMPUESTO_IVA = 0.12;         // Impuesto del 12% aplicable en Guatemala
    const COSTO_HOSPEDAJE_DIA = 75;    // Cuota diaria por noche de hospitalización (Q)
    const LIMITE_ALERTA_FINANCIERA = 1200; // Umbral operativo para flujos lógicos especiales

    // ================================================================
    // 2. VARIABLES GLOBALES (Uso estricto de let - Mínimo 5)
    // ================================================================
    let coleccionPacientes = [];       // Array colector para los objetos estructurados
    let filtroEspecieActual = 'todos'; // Control del estado de filtrado en la interfaz
    let totalGeneralCaja = 0;          // Acumulador matemático global
    let correlativoIdPaciente = 0;     // Incremental único para los identificadores de pacientes
    let sistemaEnEjecucion = true;     // Variable lógica de control de estado del sistema

    // ================================================================
    // 3. SELECCIÓN DE ELEMENTOS DEL DOM (Selectores nativos JS)
    // ================================================================
    const formularioMascota = document.getElementById('formularioVeterinaria'); // Por ID
    const tablaCuerpoContenedor = document.querySelector('#cuerpoTabla');       // Por Selector CSS

    // ================================================================
    // 4. ANIMACIONES CON JQUERY AL CARGAR (Mínimo 2 distintas)
    // ================================================================
    $('.encabezado-sitio').hide().fadeIn(1200);      // Animación 1: Entrada suave por opacidad
    $('.tarjeta-contenedor').hide().slideDown(900); // Animación 2: Despliegue de cortina vertical

    // ================================================================
    // 5. FUNCIONES PROPIAS DEL DESARROLLADOR (Mínimo 4)
    // ================================================================
    
    // Función 1: Con parámetros y retorno financiero matemático
    function calcularCostoTotalEstadía(costoBase, dias) {
        if (isNaN(costoBase) || isNaN(dias)) return 0; // Uso de función predefinida 'isNaN'
        
        let subtotalServicios = costoBase + (dias * COSTO_HOSPEDAJE_DIA);
        return subtotalServicios + (subtotalServicios * IMPUESTO_IVA); // Retorna el precio calculado con IVA
    }

    // Función 2: Arrow Function para validación precisa y saneamiento de cadenas
    const validarLargoNombre = (cadenaTexto) => cadenaTexto.trim().length >= 3; // Uso de método predefinido '.trim()'

    // Función 3: Estructura de control avanzada y control de excepciones (try/catch)
    function verificarMontoSeguroMatematico(montoBruto) {
        try {
            // Estructura de decisión obligatoria con comparación de tipo estricto (===)
            if (montoBruto === 0) {
                throw new Error("Monto Erróneo: El cargo calculado no puede procesarse en cero.");
            }
            
            // Uso de objeto matemático predefinido 'Math' para redondear centavos
            if (montoBruto > LIMITE_ALERTA_FINANCIERA) {
                return Math.floor(montoBruto); // Redondeo por truncamiento hacia abajo
            } else {
                return Math.round(montoBruto); // Redondeo entero tradicional
            }
        } catch (error) {
            // Captura segura de la excepción en la consola sin interrumpir la ejecución de la app
            console.error("Manejador Técnico de Caja: " + error.message);
            return montoBruto;
        }
    }

    // Función 4: Inyección y manipulación dinámica del DOM mediante colecciones e iteradores
    function actualizarVistaInterfazTabla() {
        let filasDinamicasHtml = '';
        
        // Uso de métodos de filtrado avanzados aplicados a arreglos (.filter)
        let registrosFiltrados = coleccionPacientes.filter(paciente => {
            if (filtroEspecieActual === 'todos') return true;
            return paciente.especie === filtroEspecieActual; // Coincidencia exacta de propiedad
        });

        if (registrosFiltrados.length === 0) {
            filasDinamicasHtml = `<tr><td colspan="5" class="text-center text-muted py-4"><i class="bi bi-info-circle"></i> No se registran pacientes clínicos bajo esta categoría.</td></tr>`;
        } else {
            // Estructura de bucle iterativo .forEach para recorrer objetos clave-valor
            registrosFiltrados.forEach((paciente) => {
                // Inyección dinámica al HTML usando Template Strings sintácticos
                filasDinamicasHtml += `
                    <tr class="item-fila">
                        <td class="ps-3"><strong>#00${paciente.id}</strong></td>
                        <td>${paciente.nombre}</td>
                        <td><span class="badge bg-secondary">${paciente.especie}</span></td>
                        <td>${paciente.diasHospitalizacion} día(s)</td>
                        <td class="text-end pe-3 fw-bold text-primary">Q${paciente.totalFacturado.toFixed(2)}</td>
                    </tr>
                `;
            });
        }

        // Modificación del contenido de la tabla mediante métodos de jQuery
        $('#cuerpoTabla').html(filasDinamicasHtml);

        // Uso del método superior .reduce() para sumarizar la contabilidad global de los objetos
        let granTotalCalculado = coleccionPacientes.reduce((acumulador, item) => acumulador + item.totalFacturado, 0);
        
        // Modificación del contenido del texto en la interfaz
        $('#granTotal').text('Q' + granTotalCalculado.toFixed(2));
    }

    // ================================================================
    // 6. VALIDACIONES Y EVENTOS (Mínimo 2 eventos registrados)
    // ================================================================

    // Evento 1: Controladores de filtros de las categorías de animales mediante jQuery (.on)
    $('.btn-filtro').on('click', function() {
        $('.btn-filtro').removeClass('active');
        $(this).addClass('active');
        
        filtroEspecieActual = $(this).data('categoria'); // Lectura dinámica del atributo data del elemento
        
        // Animación complementaria de transición fluida sobre el cuerpo de la tabla
        $('#cuerpoTabla').hide().fadeIn(350);
        actualizarVistaInterfazTabla();
    });

    // Evento 2: Envío, interrupción y validación completa del formulario mediante JavaScript Nativo
    formularioMascota.addEventListener('submit', function(e) {
        e.preventDefault(); // USO OBLIGATORIO: Detiene el envío síncrono por defecto y previene la recarga
        
        // Limpiar estilos y mensajes de errores clínicos previos
        $('.msg-error').text('').hide();
        $('input').removeClass('campo-error');

        // Captura, saneamiento y conversiones de tipo numéricas explícitas (parseFloat e parseInt)
        let nombreIngresado = document.getElementById('txtNombre').value.trim();
        let costoIngresado = parseFloat(document.getElementById('txtCosto').value);
        let diasIngresados = parseInt(document.getElementById('txtDias').value);
        let especieSeleccionada = document.getElementById('selEspecie').value;

        let formularioEsValido = true;

        // Validación estricta del campo Nombre Mascota
        if (!validarLargoNombre(nombreIngresado)) {
            $('#err-nombre').text('El nombre clínico ingresado debe poseer al menos 3 caracteres válidos.').show();
            $('#txtNombre').addClass('campo-error'); // Respuesta de error visual estético
            formularioEsValido = false;
        }

        // Validación estricta del campo Costo Base
        if (isNaN(costoIngresado) || costoIngresado <= 0) {
            $('#err-costo').text('Por favor, asigne un valor monetario numérico real superior a Q0.00.').show();
            $('#txtCosto').addClass('campo-error'); // Respuesta de error visual estético
            formularioEsValido = false;
        }

        // Validación estricta del campo Días de Hospitalización
        if (isNaN(diasIngresados) || diasIngresados < 1) {
            $('#err-dias').text('La cantidad de días médicos mínimos admisibles debe ser de 1 día.').show();
            $('#txtDias').addClass('campo-error'); // Respuesta de error visual estético
            formularioEsValido = false;
        }

        // Evaluación lógica condicional del estado del formulario antes de procesar el registro
        if (formularioEsValido === true) {
            
            // Invocación secuencial de funciones lógicas del Bloque 5
            let totalPrevioCalculado = calcularCostoTotalEstadía(costoIngresado, diasIngresados);
            let totalSeguroFormateado = verificarMontoSeguroMatematico(totalPrevioCalculado);

            // Estructura de Objeto Clave-Valor que recopila la información del paciente
            let objetoMascotaPaciente = {
                id: ++correlativoIdPaciente,
                nombre: nombreIngresado,
                especie: especieSeleccionada,
                diasHospitalizacion: diasIngresados,
                totalFacturado: totalSeguroFormateado
            };

            // Adición del objeto al arreglo global usando el método .push()
            coleccionPacientes.push(objetoMascotaPaciente);

            // Refrescar de manera inmediata la tabla con el nuevo elemento cargado
            actualizarVistaInterfazTabla();
            
            // Limpieza física de las cajas de texto para un próximo uso
            formularioMascota.reset();

            // ========================================================
            // 7. PLUGINS (Uso obligatorio de SweetAlert2)
            // ========================================================
            Swal.fire({
                title: '¡Operación Exitosa!',
                text: `El paciente [${nombreIngresado}] ha sido debidamente procesado y almacenado en las colecciones del turno.`,
                icon: 'success', // Configuración correcta del icono semántico requerido
                confirmButtonText: 'Continuar',
                confirmButtonColor: '#0d6efd',
                timer: 3000 // Cierre automático preventivo de cortesía
            });

        } else {
            // Lanzamiento de alerta de fallo del plugin por errores en los datos capturados
            Swal.fire({
                title: 'Campos Erróneos',
                text: 'No se puede guardar el registro. Por favor, verifique las notificaciones marcadas en rojo.',
                icon: 'error', // Tipo de notificación de bloqueo
                confirmButtonText: 'Entendido',
                confirmButtonColor: '#dc3545'
            });
        }
    });
});