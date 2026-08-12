import { createServer } from "node:http";

const puerto = Number(process.env.PORT ?? 3000);

const estudiantesSimulados = [
  { id: 1, nombre: "Ana García", carrera: "Sistemas" },
  { id: 42, nombre: "Juan Pérez", carrera: "Industrial" },
  { id: 99, nombre: "María López", carrera: "Mecánica" }
];

const servidor = createServer((solicitud, respuesta) => {
  respuesta.setHeader("Content-Type", "application/json; charset=utf-8");

  const metodo = solicitud.method;
  const urlCompleta = solicitud.url ?? "";

  if (metodo === "GET" && urlCompleta === "/salud") {
    respuesta.writeHead(200);
    respuesta.end(JSON.stringify({ estado: "ok", fecha: new Date().toISOString() }));
    return;
  }

  if (metodo === "GET" && urlCompleta === "/hora") {
    respuesta.writeHead(200);
    respuesta.end(JSON.stringify({ hora_actual: new Date().toLocaleTimeString() }));
    return;
  }

  if (metodo === "GET" && urlCompleta.startsWith("/estudiantes/")) {
    const partesUrl = urlCompleta.split("/");
    const idParametro = partesUrl[2]; 
    const idBuscado = Number(idParametro);

    if (isNaN(idBuscado) || !idParametro) {
      respuesta.writeHead(400);
      respuesta.end(JSON.stringify({ error: "El ID del estudiante debe ser un número." }));
      return;
    }

    const estudiante = estudiantesSimulados.find((e) => e.id === idBuscado);

    if (estudiante) {
      respuesta.writeHead(200);
      respuesta.end(JSON.stringify(estudiante));
    } else {
      respuesta.writeHead(404);
      respuesta.end(JSON.stringify({ error: `Estudiante con ID ${idBuscado} no encontrado.` }));
    }
    return;
  }

  respuesta.writeHead(404);
  respuesta.end(JSON.stringify({ error: "Recurso no encontrado" }));
});

servidor.listen(puerto, () => {
  console.log(`Servidor disponible en http://localhost:${puerto}`);
});
