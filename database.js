const mysql = require("mysql2");
//Importamos la libreria mysql2 para conectar a MySQL

const conexion = mysql.createConnection({ //Creamos conexion
    host: "localhost",
    //Servidor donde se encuentra la base de datos
    user: "root",
    //Usuario de MySQL
    password: "Vanezza1234%@",
    //Contraseña del usuario
    database: "empresa",
    //Nombre de la base de datos
});

conexion.connect(function(error){
    //Abrimos la conexion a la base de datos
    if(error){ //Si ocurre un error, se muestre en consola
        console.log("Error al conectar MySQL: ", error);
        return;
    }

    //Si todo funciona, tambien muestre un msj
    console.log("Conexion exitosa");
});

module.exports = conexion;
//Exportar la conexion y usarla en otros archivos