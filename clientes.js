const conexion = require('./database');

function obtenerClientes(callback){

    conexion.query("SELECT * FROM clientes", callback);

}

function insertarCliente(nombre, apellido, telefono, correo, ciudad, callback){

    conexion.query(
        "INSERT INTO clientes(nombre,apellido,telefono,correo,ciudad) VALUES(?,?,?,?,?)",
        [nombre,apellido,telefono,correo,ciudad],
        callback
    );

}

function actualizarCliente(id,nombre,apellido,telefono,correo,ciudad,callback){

    conexion.query(
        "UPDATE clientes SET nombre=?,apellido=?,telefono=?,correo=?,ciudad=? WHERE id=?",
        [nombre,apellido,telefono,correo,ciudad,id],
        callback
    );

}

function eliminarCliente(id,callback){

    conexion.query(
        "DELETE FROM clientes WHERE id=?",
        [id],
        callback
    );

}

module.exports={
    obtenerClientes,
    insertarCliente,
    actualizarCliente,
    eliminarCliente
};