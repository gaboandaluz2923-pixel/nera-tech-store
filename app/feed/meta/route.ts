import { catalogoCompleto, configTienda, type ProductoDetalle, type VarianteTienda } from "@/lib/tienda/datos";
import { precioConDescuento, TEXTO_CONDICION, usd2 } from "@/lib/tienda/formato";
import { mesesGarantia } from "@/lib/tienda/garantia";
import { SITE_URL } from "@/lib/url-sitio";

// Feed del catálogo para Meta (Commerce Manager → catálogo de WhatsApp, Facebook e Instagram).
// Meta visita esta dirección cada hora y actualiza el catálogo solo; de ahí saca el agente de IA de
// WhatsApp los productos, fotos, precios y enlaces. Una línea por variante (memoria + color):
//   - id = id de la variante (el mismo que manda el Pixel, para que anuncios y catálogo coincidan)
//   - el precio es el publicado (tarjeta / tasa 0%); el de efectivo va escrito en la descripción
//   - el plazo de entrega va escrito al inicio de la descripción y en custom_label_0, según la regla de la
//     tienda: en bodega → menos de 24 horas; del proveedor → menos de 48 horas (se confirma existencia)
// No lleva costos, existencias exactas ni nada que no esté ya en la ficha pública.

const ENTREGA = {
  bodega: { etiqueta: "En bodega - entrega en menos de 24 horas", texto: "EN BODEGA: se entrega en menos de 24 horas (no hay entregas en domingo)." },
  proveedor: {
    etiqueta: "Bajo pedido - entrega en menos de 48 horas",
    texto: "BAJO PEDIDO: se entrega en menos de 48 horas; confirmamos existencia con el proveedor antes de cobrar (no hay entregas en domingo).",
  },
  agotado: { etiqueta: "Agotado", texto: "AGOTADO por ahora: no ofrecerlo; se puede avisar al cliente cuando vuelva." },
} as const;

const CONDICION_META = { nuevo: "new", open_box: "used", usado: "used" } as const;

const xml = (v: string) =>
  v
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const absoluta = (url: string) => (url.startsWith("http") ? url : `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`);
const precioMeta = (n: number) => `${n.toFixed(2)} USD`;
const campo = (nombre: string, valor: string | null | undefined) => (valor ? `      <g:${nombre}>${xml(valor)}</g:${nombre}>\n` : "");

function item(p: ProductoDetalle, v: VarianteTienda, descuento: number, mesesGar: number) {
  const titulo = [p.nombre, v.memoria, v.color, p.condicion === "open_box" ? "(Open Box)" : null].filter(Boolean).join(" ");
  const efectivo = precioConDescuento(v.precio, descuento);
  const descripcion = [
    ENTREGA[v.disponibilidad].texto,
    p.resumen ?? p.descripcion ?? p.nombre,
    `${TEXTO_CONDICION[p.condicion].largo}.`,
    descuento > 0
      ? `Precio con tarjeta o tasa 0%: ${usd2(v.precio)}. En efectivo o transferencia: ${usd2(efectivo)}.`
      : `Precio: ${usd2(v.precio)}.`,
    `Garantía de ${mesesGar} meses.`,
    p.campana ? `${p.campana.nombre}: envío gratis a todo el país.` : null,
  ]
    .filter(Boolean)
    .join(" ")
    .slice(0, 4900);
  const fotos = p.imagenes.length ? p.imagenes : p.imagen ? [p.imagen] : [];
  if (!fotos.length || !(v.precio > 0)) return ""; // Meta rechaza productos sin foto o sin precio
  const enOferta = v.precioRegular !== null && v.precioRegular > v.precio;
  return (
    "    <item>\n" +
    campo("id", v.id) +
    campo("item_group_id", p.variantes.length > 1 ? p.id : null) +
    campo("title", titulo.slice(0, 150)) +
    campo("description", descripcion) +
    campo("availability", v.disponibilidad === "agotado" ? "out of stock" : "in stock") +
    campo("condition", CONDICION_META[p.condicion]) +
    campo("price", precioMeta(enOferta ? v.precioRegular! : v.precio)) +
    campo("sale_price", enOferta ? precioMeta(v.precio) : null) +
    campo("link", `${SITE_URL}/producto/${p.slug}`) +
    campo("image_link", absoluta(fotos[0].url)) +
    fotos
      .slice(1, 10)
      .map((f) => campo("additional_image_link", absoluta(f.url)))
      .join("") +
    campo("brand", p.marca ?? "Nera Tech") +
    campo("color", v.color) +
    campo("product_type", p.categoriaNombre) +
    campo("custom_label_0", ENTREGA[v.disponibilidad].etiqueta) +
    campo("custom_label_1", p.categoriaNombre) +
    campo("custom_label_2", p.campana ? `Campaña: ${p.campana.nombre}` : null) +
    "    </item>\n"
  );
}

export async function GET() {
  const [productos, c] = await Promise.all([catalogoCompleto(), configTienda()]);
  // Lo de bodega primero (es lo que más conviene vender), después lo del proveedor y al final lo agotado
  const orden = { bodega: 0, proveedor: 1, agotado: 2 } as const;
  const items = productos
    .flatMap((p) => p.variantes.map((v) => ({ p, v })))
    .sort((a, b) => orden[a.v.disponibilidad] - orden[b.v.disponibilidad])
    .map(({ p, v }) => item(p, v, c.descuentoSinTarjeta, mesesGarantia(c.garantia, p.categoria)))
    .join("");
  const cuerpo =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">\n  <channel>\n` +
    `    <title>Nera Tech</title>\n    <link>${xml(SITE_URL)}</link>\n` +
    `    <description>Catálogo de Nera Tech: celulares y accesorios nuevos en El Salvador</description>\n` +
    items +
    `  </channel>\n</rss>\n`;
  return new Response(cuerpo, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=600" },
  });
}
