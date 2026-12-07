// Post-build: con `output: "export"` + `trailingSlash`, Next 16 escribe los payloads de prefetch
// como `ruta/__next.seg/__PAGE__.txt`, pero el cliente los pide como `ruta/__next.seg.__PAGE__.txt`.
// Se copia cada archivo con el nombre esperado para evitar 404 en cada prefetch.
// shortcut: copia en vez de reescritura en el servidor; retirar si una versión de Next lo corrige.
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));
let copied = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(full, name, dir);
    else walk(full);
  }
}

// __next.a/b/__PAGE__.txt  ->  __next.a.b.__PAGE__.txt (en el directorio padre)
function flatten(dir, prefix, parent) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) flatten(full, `${prefix}.${name}`, parent);
    else {
      copyFileSync(full, join(parent, `${prefix}.${name}`));
      copied++;
    }
  }
}

walk(OUT);
console.log(`flatten-segments: ${copied} archivo(s) de prefetch copiados`);
