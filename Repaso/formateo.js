// diseñar un programa de como formatear un computador 

const formatearPC = () => {

    let respuesta;

    do {
        respuesta = prompt("¿Desea formatear el computador? (si/no)").toLowerCase();
    } while (respuesta !== "si" && respuesta !== "no");

    if (respuesta === "si") {
        console.log("Paso 1: Hacer copia de seguridad.");
        console.log("Paso 2: Crear USB booteable.");
        console.log("Paso 3: Configurar BIOS.");
        console.log("Paso 4: Instalar sistema operativo.");
        console.log("Formateo completado.");
    } else {
        console.log("Proceso cancelado.");
    }
}


formatearPC();