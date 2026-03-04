//Diseñar un programa que de el paso a paso de como formatear un computador js con funciones tipo flecha
// Programa paso a paso para formatear un computador

const abrirConfiguracion = () => {
  console.log("Paso 1: Abre Configuración y selecciona 'Sistema' o 'Actualización y seguridad' según tu versión de Windows.")
}

const irRecuperacion = () => {
  console.log("Paso 2: Dirígete a 'Recuperación' y selecciona 'Restablecer este PC'.")
}

const elegirRestablecimiento = () => {
  console.log("Paso 3: Elige entre:");
  console.log("   - Conservar mis archivos: Mantiene tus documentos pero elimina programas y configuraciones.")
  console.log("   - Quitar todo: Borra todos los datos, ideal para un formateo completo.")
}

const seleccionarOrigen = () => {
  console.log("Paso 4: Decide si deseas descargar Windows desde la nube o usar la reinstalación local.")
  console.log("   - Nube: Descarga la versión más reciente.")
  console.log("   - Local: Usa los archivos ya presentes en tu equipo.")
};

const confirmarReinicio = () => {
  console.log("Paso 5: Confirma las advertencias y pulsa 'Restablecer'.")
  console.log("El equipo se reiniciará varias veces hasta completar la instalación.")
}

const formatearWindowsConfiguracion = () => {
  abrirConfiguracion();
  irRecuperacion();
  elegirRestablecimiento();
  seleccionarOrigen();
  confirmarReinicio();
};

formatearWindowsConfiguracion();
