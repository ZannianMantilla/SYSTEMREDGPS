// Pruebas del asistente: `npm test` (Node ejecuta TypeScript de forma nativa).
import { test } from "node:test";
import assert from "node:assert/strict";
import { answer, intentOf, MAIN_MENU } from "./trackbot.ts";

test("cada botón del menú principal tiene respuesta propia", () => {
  for (const q of MAIN_MENU) assert.notEqual(intentOf(q), "fallback", q);
});

test("reconoce preguntas comunes (con tildes, mayúsculas y signos)", () => {
  const cases: [string, string][] = [
    ["¿Cuánto cuesta el servicio?", "planes"],
    ["Plan Básico", "basico"],
    ["¿Cuánto cuesta el plan profesional?", "profesional"],
    ["¿Qué servicio de rastreo tienen?", "rastreo"],
    ["quiero cámaras en mis buses", "camaras"],
    ["¿Tienen control de COMBUSTIBLE?", "combustible"],
    ["no aparece mi NIT", "nit-no"],
    ["olvidé mi contraseña de la plataforma", "plataforma"],
    ["alertas por whatsapp", "alertas-wa"],
    ["¿dónde están ubicados?", "contacto"],
    ["quiero hablar con un asesor", "asesor"],
    ["integración RNDC", "rndc"],
    ["hola", "saludo"],
  ];
  for (const [q, id] of cases) assert.equal(intentOf(q), id, q);
});

test("si no entiende, ofrece un asesor con la pregunta incluida", () => {
  const r = answer("xyzzy plugh");
  assert.equal(intentOf("xyzzy plugh"), "fallback");
  assert.ok(r.actions?.[0].href.includes(encodeURIComponent("xyzzy plugh")));
});

test("las respuestas usan los datos reales del sitio", () => {
  assert.match(answer("contacto").text, /3164457398/);
  assert.ok(answer("plataforma").actions?.some((a) => a.href === "https://users.sysgpslocation.com/login"));
});
