// ===============================
// PERSONALIZÁ LA FECHA DEL EVENTO
// Formato: AAAA-MM-DDTHH:MM:SS
// ===============================
const fechaEvento = new Date("Feb 15 2027 14:32:48 GMT-0600").getTime();

function actualizarCuenta() {
  const ahora = Date.now();
  const diferencia = Math.max(0, fechaEvento - ahora);

  const dias = Math.floor(diferencia / 86400000);
  const horas = Math.floor((diferencia % 86400000) / 3600000);
  const minutos = Math.floor((diferencia % 3600000) / 60000);
  const segundos = Math.floor((diferencia % 60000) / 1000);

  document.getElementById("days").textContent = String(dias).padStart(3, "0");
  document.getElementById("hours").textContent = String(horas).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutos).padStart(2, "0");
  document.getElementById("seconds").textContent = String(segundos).padStart(2, "0");
}
actualizarCuenta();
setInterval(actualizarCuenta, 1000);

// ===============================
// BOTÓN PARA AGENDAR EN CALENDARIO
// ===============================
// const eventoICS = [
//   "BEGIN:VCALENDAR",
//   "VERSION:2.0",
//   "PRODID:-//Invitacion XV//ES",
//   "BEGIN:VEVENT",
//   "DTSTART:20261114T200000",
//   "DTEND:20261115T020000",
//   "SUMMARY:Mis XV años de Valentina",
//   "DESCRIPTION:¡Te espero para celebrar mis quince años!",
//   "LOCATION:Salón de eventos - Av. Ejemplo 123",
//   "END:VEVENT",
//   "END:VCALENDAR"
// ].join("\r\n");

// document.getElementById("calendarBtn").addEventListener("click", function(e) {
//   e.preventDefault();
//   const archivo = new Blob([eventoICS], { type: "text/calendar;charset=utf-8" });
//   const url = URL.createObjectURL(archivo);
//   const enlace = document.createElement("a");
//   enlace.href = url;
//   enlace.download = "mis-xv.ics";
//   enlace.click();
//   URL.revokeObjectURL(url);
// });