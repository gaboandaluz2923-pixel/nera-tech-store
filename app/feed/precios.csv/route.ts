import { catalogoCompleto, configTienda } from "@/lib/tienda/datos";
import { precioConDescuento, TEXTO_CONDICION } from "@/lib/tienda/formato";
import { mesesGarantia } from "@/lib/tienda/garantia";
import { SITE_URL } from "@/lib/url-sitio";

// Lista de precios en CSV para el agente de IA de Meta (Messenger / Instagram / WhatsApp).
// El agente no lee el catálogo de Commerce Manager: aprende productos y precios de una "lista de precios"
// (archivo o Hoja de cálculo de Google vinculada). Una hoja de Google lee esta dirección con IMPORTDATA y
// así la lista se mantiene al día sola. Una fila por variante; lo de bodega primero. Sin costos ni datos internos.

const ENTREGA = {
  bodega: "En bodega: entrega en menos de 24 horas",
  proveedor: "Bajo pedido: entrega en menos de 48 horas (se confirma existencia antes de cobrar)",
  agotado: "AGOTADO: no ofrecer",
} as const;

const celda = (v: string | number) => {
  const s = String(v).replace(/\s+/g, " ").trim();
  // Evita que la hoja de cálculo interprete fórmulas
  const seguro = /^[=+\-@]/.test(s) ? `'${s}` : s;
  return /[",\n]/.test(seguro) ? `"${seguro.replace(/"/g, '""')}"` : seguro;
};

export async function GET() {
  const [productos, c] = await Promise.all([catalogoCompleto(), configTienda()]);
  const orden = { bodega: 0, proveedor: 1, agotado: 2 } as const;
  const filas = productos
    .flatMap((p) => p.variantes.map((v) => ({ p, v })))
    .filter(({ v }) => v.precio > 0)
    .sort((a, b) => orden[a.v.disponibilidad] - orden[b.v.disponibilidad] || a.p.categoriaNombre.localeCompare(b.p.categoriaNombre))
    .map(({ p, v }) =>
      [
        [p.nombre, v.memoria, v.color, p.condicion === "open_box" ? "(Open Box)" : null].filter(Boolean).join(" "),
        p.categoriaNombre,
        p.marca ?? "",
        `$${v.precio.toFixed(2)}`,
        `$${precioConDescuento(v.precio, c.descuentoSinTarjeta).toFixed(2)}`,
        ENTREGA[v.disponibilidad],
        TEXTO_CONDICION[p.condicion].etiqueta,
        `${mesesGarantia(c.garantia, p.categoria)} meses`,
        p.resumen ?? "",
        `${SITE_URL}/producto/${p.slug}`,
      ]
        .map(celda)
        .join(","),
    );
  const encabezado = [
    "Producto",
    "Categoría",
    "Marca",
    "Precio con tarjeta o tasa 0%",
    "Precio en efectivo o transferencia",
    "Disponibilidad y entrega",
    "Condición",
    "Garantía",
    "Descripción",
    "Enlace",
  ].join(",");
  return new Response(`﻿${[encabezado, ...filas].join("\n")}\n`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=600" },
  });
}
