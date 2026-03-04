
const formatear = () => {
    console.log("El paso numero 1 es ingresar a configuracion del sistema")
    let entrada0 = prompt("Ingrese la palabra ok cuando lo haya realizando")
    console.log("el paso numero 2 es dirigirse a sistema")
    let entrada1 = prompt ("ingrese la palabra ok cuando lo haya realizado")
    console.log("el tercer paso es dirigirse a recuperacion")
    let entrada2 = prompt ("ingrese la palabra ok cuando lo haya realizado")
    console.log("el cuarto paso es darle a el boton de restabecer este equipo")
    let entrada3 = prompt ("ingrese la palabra ok cuando lo haya realizado")
}

const salir = () => {
    console.log("Has salido del asistente correctamente")
}


let option = Number(prompt("Ingrese la opcion a seleccionar "))

switch (option) {
    case 1:
        formatear
    break;
    
    case 2:
        salir
    break;

    default:
        console.log("Ingrese una opcion valida")

}