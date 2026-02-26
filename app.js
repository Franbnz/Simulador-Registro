
let listaUsuarios = [];

function obtenerDatos() {

    let nombre = prompt("Ingrese su nombre:");
    let edad = parseInt(prompt("Ingrese su edad:"));
    let nacionalidad = prompt("Ingrese su nacionalidad:");

    return {
        nombre: nombre,
        edad: edad,
        nacionalidad: nacionalidad
    };
}

function clasificarEdad(edad) {

    if (edad < 18) {
        return "Menor de edad";
    } else if (edad <= 25) {
        return "Joven adulto";
    } else if (edad <= 40) {
        return "Adulto";
    } else {
        return "Adulto mayor";
    }
}

function mostrarResumen(datos, categoria) {

    alert(" RESUMEN DEL REGISTRO \n\n" +
          "Nombre: " + datos.nombre +
          "\nEdad: " + datos.edad +
          "\nNacionalidad: " + datos.nacionalidad +
          "\nCategoría: " + categoria);

    console.log(" DATOS DEL USUARIO ");
    console.log("Nombre: " + datos.nombre);
    console.log("Edad: " + datos.edad);
    console.log("Nacionalidad: " + datos.nacionalidad);
    console.log("Categoría: " + categoria);
}

function iniciarPrograma() {

    let datos = obtenerDatos();

    let categoria = clasificarEdad(datos.edad);

    listaUsuarios.push({
        nombre: datos.nombre,
        edad: datos.edad,
        nacionalidad: datos.nacionalidad,
        categoria: categoria
    });

    mostrarResumen(datos, categoria);

    console.log("=== LISTA COMPLETA DE USUARIOS ===");
    console.log(listaUsuarios);
}

iniciarPrograma();