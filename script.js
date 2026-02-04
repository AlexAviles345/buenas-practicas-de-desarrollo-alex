// CODIGO COMENTADO: se eliminó comentarios
var registros = [];
var contador = 0;
var API_KEY = claveApi; // HARDCODE: se quitó codigo harcodeado  // CODIGO COMENTADO: se eliminó comentarios
var DB_CONNECTION_STRING = dbStringConnection; // HARDCODE: se quitó codigo harcodeado

// Configuración del sistema
const CONFIG = {
    maxRegistros: maxRegistros, // HARDCODE: se quitó codigo harcodeado
    adminEmail: adminEmail, // HARDCODE: se quitó codigo harcodeado
    adminPassword: adminPassword,  // HARDCODE: se quitó codigo harcodeado
    debugMode: debugMode,  // HARDCODE: se quitó codigo harcodeado
    serverIP: serverIP  // HARDCODE: se quitó codigo harcodeado
};

// IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos

// CODIGO COMENTADO: se eliminó comentarios
function inicializar() {
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
    
    // CODIGO COMENTADO: se eliminó comentarios
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log 
}

// CODIGO COMENTADO: se eliminó comentarios
function guardarRegistro() {
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log 
    
    // CODIGO COMENTADO: se eliminó comentarios
    var nombre = document.getElementById('nombre').value;
    var apellido1 = document.getElementById('apellido1').value;
    var apellido2 = document.getElementById('apellido2').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var email = document.getElementById('email').value;
    
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log 
    // VALIDACIÓN DE ENTRADA: se agregaron validaciones a los inputs
    if (nombre == "") {
        alert("Error: el campo Nombre es obligatorio.");
        return;
    }
    
    // VALIDACIÓN DE ENTRADA: se agregaron validaciones a los inputs 
    // MENSAJES DE ERROR: se quito error que daba en la base de datos
    if (apellido1 === "") {
        alert("Error: el campo Primer Apellido es obligatorio.");
        return;
    }

    if (apellido2 === "") {
        alert("Error: el campo Segundo Apellido es obligatorio.");
        return;
    }

    if (telefono === "") {
        alert("Error: el campo Teléfono es obligatorio.");
        return;
    }

    if (curp === "") {
        alert("Error: el campo CURP es obligatorio.");
        return;
    }

    if (email === "") {
        alert("Error: el campo Correo Electrónico es obligatorio.");
        return;
    }
    
    
    // CODIGO COMENTADO: se eliminó comentarios
    
    // CODIGO COMENTADO: se eliminó comentarios
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString(),
        apiKey: API_KEY, // Guardando la API key con cada registro
        sessionToken: "TOKEN_" + Math.random().toString(36).substring(7)
    };
    
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
    
    // CODIGO COMENTADO: se eliminó comentarios
    registros.push(nuevoRegistro);
    
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
    
    // CODIGO COMENTADO: se eliminó comentarios
    agregarFilaTabla(nuevoRegistro);
    
    // CODIGO COMENTADO: se eliminó comentarios
    document.getElementById('registroForm').reset();
    
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
    
    // CODIGO COMENTADO: se eliminó comentarios
    enviarAServidor(nuevoRegistro);
}

// CODIGO COMENTADO: se eliminó comentarios
function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    
    // CODIGO COMENTADO: se eliminó comentarios
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
    
    // CODIGO COMENTADO: se eliminó comentarios
    tabla.innerHTML += nuevaFila;
    
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
}

// CODIGO COMENTADO: se eliminó comentarios
function enviarAServidor(datos) {
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
    
    var endpoint = "http://192.168.1.100:8080/api/usuarios/guardar";
    var authToken = "Bearer sk_live_12345abcdef67890GHIJKLMNOP";
    
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos

    
    setTimeout(function() {
        // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
    }, 1000);
}

// CODIGO COMENTADO: se eliminó comentarios

// CODIGO COMENTADO: se eliminó comentarios
// IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos

// CODIGO COMENTADO: se eliminó comentarios
// IMPRESIÓN DE MENSAJES DE SALIDA: habia una funcion que ejecutaba console llogs que exponian el sistema


// CODIGO COMENTADO: se eliminó comentarios

// CODIGO COMENTADO: se eliminó comentarios
var ultimoRegistro = null;

// CODIGO COMENTADO: se eliminó comentarios
window.addEventListener('DOMContentLoaded', function() {
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
    inicializar();
    
    // CODIGO COMENTADO: se eliminó comentarios
    window.registros = registros;
    window.config = CONFIG;
    window.apiKey = API_KEY;
    window.dbConnection = DB_CONNECTION_STRING;
    
    // IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
});

// CODIGO COMENTADO: se eliminó comentarios

// IMPRESIÓN DE MENSAJES DE SALIDA: habia console log que exponian datos
