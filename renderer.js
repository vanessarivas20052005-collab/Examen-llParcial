const {
    obtenerClientes,
    insertarCliente,
    actualizarCliente,
    eliminarCliente
} = require('./clientes');

const btnCargar = document.getElementById('btnCargar');
const tablaClientes = document.getElementById('tablaClientes');

const nombre = document.getElementById('nombre');
const apellido = document.getElementById('apellido');
const telefono = document.getElementById('telefono');
const correo = document.getElementById('correo');
const ciudad = document.getElementById('ciudad');

let idEditar = null;

const btnGuardar = document.getElementById('btnGuardar');

btnCargar.addEventListener("click", function () {
    cargarClientes();
});

btnGuardar.addEventListener("click", function () {

    if (
        nombre.value === "" ||
        apellido.value === "" ||
        telefono.value === "" ||
        correo.value === "" ||
        ciudad.value === ""
    ) {
        alert("Por favor, complete todos los campos");
        return;
    }

    if (idEditar !== null) {

        actualizarCliente(
            idEditar,
            nombre.value,
            apellido.value,
            telefono.value,
            correo.value,
            ciudad.value,
            function (error, resultados) {

                if (error) {
                    console.log("Error al actualizar cliente:", error);
                    alert("Error: " + error.message);
                    return;
                }

                alert("Cliente actualizado correctamente");

                idEditar = null;
                limpiarCampos();
                cargarClientes();

                btnGuardar.textContent = "Guardar";
                btnGuardar.classList.remove("btn-warning");
                btnGuardar.classList.add("btn-success");
            }
        );

    } else {

        insertarCliente(
            nombre.value,
            apellido.value,
            telefono.value,
            correo.value,
            ciudad.value,
            function (error, resultados) {

                if (error) {
                    console.log("Error al insertar cliente:", error);
                    alert("Error: " + error.message);
                    return;
                }

                alert("Cliente registrado correctamente");

                limpiarCampos();
                cargarClientes();
            }
        );

    }

});

function limpiarCampos() {

    nombre.value = "";
    apellido.value = "";
    telefono.value = "";
    correo.value = "";
    ciudad.value = "";

}

function cargarClientes() {

    obtenerClientes(function (error, resultados) {

        if (error) {
            console.log("Error al obtener clientes:", error);
            return;
        }

        tablaClientes.innerHTML = "";

        resultados.forEach(function (cliente) {

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${cliente.id}</td>
                <td>${cliente.nombre}</td>
                <td>${cliente.apellido}</td>
                <td>${cliente.telefono}</td>
                <td>${cliente.correo}</td>
                <td>${cliente.ciudad}</td>

                <td>
                    <button class="btn btn-warning btn-sm"
                        onclick="editarCliente(
                            ${cliente.id},
                            '${cliente.nombre}',
                            '${cliente.apellido}',
                            '${cliente.telefono}',
                            '${cliente.correo}',
                            '${cliente.ciudad}'
                        )">
                        Editar
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="borrarCliente(${cliente.id})">
                        Eliminar
                    </button>
                </td>
            `;

            tablaClientes.appendChild(fila);

        });

    });

}

function editarCliente(id, nombreCliente, apellidoCliente, telefonoCliente, correoCliente, ciudadCliente) {

    idEditar = id;

    nombre.value = nombreCliente;
    apellido.value = apellidoCliente;
    telefono.value = telefonoCliente;
    correo.value = correoCliente;
    ciudad.value = ciudadCliente;

    btnGuardar.textContent = "Actualizar";
    btnGuardar.classList.remove("btn-success");
    btnGuardar.classList.add("btn-warning");

}

function borrarCliente(id) {

    let confirmacion = confirm("¿Está seguro de eliminar este cliente?");

    if (!confirmacion) {
        return;
    }

    eliminarCliente(id, function (error, resultados) {

        if (error) {
            console.log("Error al eliminar cliente:", error);
            alert("Error: " + error.message);
            return;
        }

        alert("Cliente eliminado correctamente");

        cargarClientes();

    });

}

// Hace disponibles las funciones para los botones onclick del HTML
window.editarCliente = editarCliente;
window.borrarCliente = borrarCliente;