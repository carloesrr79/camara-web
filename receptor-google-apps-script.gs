// Receptor de fotos: guarda cada foto en una carpeta de tu Google Drive.
// 1. Ve a https://script.google.com → Nuevo proyecto → pega este código.
// 2. Cambia CLAVE (opcional) y NOMBRE_CARPETA.
// 3. Implementar → Nueva implementación → Tipo: Aplicación web
//      Ejecutar como: Yo   |   Quién tiene acceso: Cualquier usuario
// 4. Copia la URL que termina en /exec y pégala en la app (⚙️) o en DEFAULT_UPLOAD_URL.

const CLAVE = "";               // si la pones, la app debe enviar la misma
const NOMBRE_CARPETA = "Fotos Cámara Web";

function doPost(e) {
  try {
    const p = JSON.parse(e.postData.contents);
    if (CLAVE && p.key !== CLAVE) return out({ ok: false, error: "Clave incorrecta" });
    const carpeta = obtenerCarpeta();
    const blob = Utilities.newBlob(Utilities.base64Decode(p.data), p.mimeType || "image/jpeg", p.name || "foto.jpg");
    const archivo = carpeta.createFile(blob);
    return out({ ok: true, id: archivo.getId(), url: archivo.getUrl() });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function obtenerCarpeta() {
  const it = DriveApp.getFoldersByName(NOMBRE_CARPETA);
  return it.hasNext() ? it.next() : DriveApp.createFolder(NOMBRE_CARPETA);
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
