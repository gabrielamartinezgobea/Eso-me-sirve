//hago este array para simular la base de datos (porque aun no contamos con ello)

const grupos = [
    {
        nombre: "Padres de 4.ª ESO del Pintor Antonio López",
        motivo: "Coordinación Viaje de Graduación",
        instituto: "IES Pintor Antonio López",
        curso: "4",
        secciones: ["A", "B", "C"],
        fechaInicio: "2026-09-01",
        fechaFin: "2027-04-30",
        privacidad: "abierto"
    },
    {
        nombre: "Recaudación de fondos para Gafas RV",
        motivo: "Madrid es Ciencia",
        instituto: "IES Pintor Antonio López",
        curso: "3",
        secciones: ["A", "B", "C"],
        fechaInicio: "2026-10-01",
        fechaFin: "2027-02-28",
        privacidad: "abierto"
    }
];

//ESTO ES IMPORTANTE porque segun mi diseño de negocio, los grupos se eliminar automáticamente al terminar su duracion
function eliminarGruposCaducados() {
    const hoy = new Date();
    const fechaActual = hoy.toISOString().split("T")[0];

    for (let i = grupos.length - 1; i >= 0; i--) {
        if (grupos[i].fechaFin < fechaActual) {
            grupos.splice(i, 1);
        }
    }
}

//funcion para ver los grupos. tienen que elegir Insti y curso y se extrae la data-zona
function mostrarGrupos(instituto, curso, zonaGrupos) {
    eliminarGruposCaducados();

    zonaGrupos.innerHTML = "";

    let encontrados = false;

    grupos.forEach(function(grupo) {

        if (
            grupo.instituto === instituto &&
            grupo.curso === curso &&
            grupo.privacidad === "abierto"
        ) {
            encontrados = true;

            const secciones = grupo.secciones.join(", ");

            const tarjetaGrupo = document.createElement("div");
            tarjetaGrupo.className = "card mt-3";

            tarjetaGrupo.innerHTML = `
                <div class="card-body">
                    <h3 class="card-title h5">${grupo.nombre}</h3>
                    <p><strong>Motivo:</strong> ${grupo.motivo}</p>
                    <p><strong>Instituto:</strong> ${grupo.instituto}</p>
                    <p><strong>Curso:</strong> ${grupo.curso}.º ESO</p>
                    <p><strong>Secciones:</strong> ${secciones}</p>
                    <p><strong>Duración:</strong> ${grupo.fechaInicio} - ${grupo.fechaFin}</p>
                    <p><strong>Privacidad:</strong> Abierto</p>
                    <button class="btn btn-success w-100 btn-unirme" type="button">
                        Unirme al grupo
                    </button>
                    <p class="mensaje-union mt-2 mb-0" aria-live="polite"></p>
                </div>
            `;

            zonaGrupos.appendChild(tarjetaGrupo);

            const botonUnirme = tarjetaGrupo.querySelector(".btn-unirme");
            const mensajeUnion = tarjetaGrupo.querySelector(".mensaje-union");

            botonUnirme.addEventListener("click", function() {
                botonUnirme.textContent = "Solicitud enviada";
                botonUnirme.disabled = true;
                mensajeUnion.textContent = "Tu solicitud para unirte al grupo ha sido enviada.";
            });
        }
    });

    if (encontrados === false) {
        zonaGrupos.innerHTML = `
            <p class="mt-3">Todavía no hay grupos disponibles para este instituto y curso.</p>
        `;
    }
}


const botonesVerGrupos = document.querySelectorAll(".btn-ver-grupos");

botonesVerGrupos.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const instituto = boton.dataset.instituto;
        const idCurso = boton.dataset.curso;
        const curso = document.querySelector("#" + idCurso).value;
        const seccion = boton.dataset.seccion;
        const zonaGrupos = document.querySelector("#" + seccion);
        const idFormulario = "formulario-" + seccion.replace("grupos-", "");
        const zonaFormulario = document.querySelector("#" + idFormulario);

        zonaFormulario.innerHTML = "";

        mostrarGrupos(instituto, curso, zonaGrupos);
    });
});

const botonesCrearGrupo = document.querySelectorAll(".btn-crear-grupo");

botonesCrearGrupo.forEach(function(boton) {

    boton.addEventListener("click", function() {

        const instituto = boton.dataset.instituto;
        const idCurso = boton.dataset.curso;
        const curso = document.querySelector("#" + idCurso).value;
        const idFormulario = boton.dataset.formulario;
        const zonaFormulario = document.querySelector("#" + idFormulario);

        const gruposDisponibles = boton.parentElement.querySelector(".grupos-disponibles");
        gruposDisponibles.innerHTML = "";

        zonaFormulario.innerHTML = `
            <div class="card mt-3">
                <div class="card-body">
                    <h3 class="h5">Crear grupo nuevo</h3>

                    <form class="formulario-grupo">

                        <div class="mb-3">
                            <label class="form-label">Motivo del grupo</label>
                            <input type="text" class="form-control" name="motivo" required>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Instituto</label>
                            <input type="text" class="form-control" value="${instituto}" readonly>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Curso</label>
                            <select class="form-select" name="curso" required>
                                <option value="1" ${curso === "1" ? "selected" : ""}>1.º ESO</option>
                                <option value="2" ${curso === "2" ? "selected" : ""}>2.º ESO</option>
                                <option value="3" ${curso === "3" ? "selected" : ""}>3.º ESO</option>
                                <option value="4" ${curso === "4" ? "selected" : ""}>4.º ESO</option>
                            </select>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Secciones participantes</label>

                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="secciones" value="A" id="seccion-a-${idFormulario}">
                                <label class="form-check-label" for="seccion-a-${idFormulario}">A</label>
                            </div>

                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="secciones" value="B" id="seccion-b-${idFormulario}">
                                <label class="form-check-label" for="seccion-b-${idFormulario}">B</label>
                            </div>

                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="secciones" value="C" id="seccion-c-${idFormulario}">
                                <label class="form-check-label" for="seccion-c-${idFormulario}">C</label>
                            </div>

                            <div class="form-check">
                                <input class="form-check-input" type="checkbox" name="secciones" value="D" id="seccion-d-${idFormulario}">
                                <label class="form-check-label" for="seccion-d-${idFormulario}">D</label>
                            </div>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Fecha de inicio</label>
                            <input type="date" class="form-control" name="fechaInicio" required>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Fecha de finalización</label>
                            <input type="date" class="form-control" name="fechaFin" required>
                        </div>

                        <div class="mb-3">
                            <label class="form-label">Privacidad del grupo</label>
                            <select class="form-select" name="privacidad" required>
                                <option value="abierto">Abierto</option>
                                <option value="privado">Privado</option>
                            </select>
                        </div>

                        <button type="submit" class="btn btn-primary w-100">
                            Crear grupo
                        </button>

                        <button type="button" class="btn btn-outline-secondary w-100 mt-2 btn-cancelar">
                            Cancelar
                        </button>

                    </form>
                </div>
            </div>
        `;


        //formulario para CREAR NUEVO GRUPO
        const formulario = zonaFormulario.querySelector(".formulario-grupo");

        formulario.addEventListener("submit", function(evento) {

            evento.preventDefault();

            const motivo = formulario.querySelector('[name="motivo"]').value;
            const cursoNuevo = formulario.querySelector('[name="curso"]').value;
            const fechaInicio = formulario.querySelector('[name="fechaInicio"]').value;
            const fechaFin = formulario.querySelector('[name="fechaFin"]').value;
            const privacidad = formulario.querySelector('[name="privacidad"]').value;
            const seccionesSeleccionadas = formulario.querySelectorAll('[name="secciones"]:checked');

            const secciones = [];

            seccionesSeleccionadas.forEach(function(seccion) {
                secciones.push(seccion.value);
            });

            if (secciones.length === 0) {
                alert("Selecciona al menos una sección.");
                return;
            }

            if (fechaFin < fechaInicio) {
                alert("La fecha de finalización debe ser posterior a la fecha de inicio.");
                return;
            }

            const nuevoGrupo = {
                nombre: motivo,
                motivo: motivo,
                instituto: instituto,
                curso: cursoNuevo,
                secciones: secciones,
                fechaInicio: fechaInicio,
                fechaFin: fechaFin,
                privacidad: privacidad
            };

            grupos.push(nuevoGrupo);

            zonaFormulario.innerHTML = `
                <div class="alert alert-success mt-3">
                    ¡Grupo creado correctamente!
                    ${privacidad === "abierto"
                        ? "Ya aparece entre los grupos disponibles."
                        : "El grupo es privado y no aparecerá en el listado público."}
                </div>
            `;

        });

        const botonCancelar = zonaFormulario.querySelector(".btn-cancelar");

        botonCancelar.addEventListener("click", function() {
            zonaFormulario.innerHTML = "";
        });

    });
});

eliminarGruposCaducados();
