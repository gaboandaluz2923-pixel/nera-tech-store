import type { Disponibilidad, ProductoDetalle, ProductoResumen } from "@/lib/tienda/datos";

// Inicio de la tienda (26 nov 2026): primero brillan los relojes inteligentes que queremos impulsar, después todo lo demás.
// Para cambiar qué sale en el banner o en qué orden van los relojes, se edita este archivo.
// Precios y disponibilidad salen siempre del catálogo: un producto oculto o agotado no se muestra.

export type ColorBanner = { nombre: string; hex: string };

type DiapositivaProductoConfig = {
  tipo: "producto";
  slug: string;
  etiqueta: string;
  titulo: string;
  texto: string;
  /** Todos los colores del modelo, aunque no los tengamos */
  colores: ColorBanner[];
  /** Foto propia del banner (ej. los tres colores juntos); si falta, la foto principal del producto */
  imagen?: { src: string; alt: string; ancho: number; alto: number };
};

type DiapositivaGrupoConfig = {
  tipo: "grupo";
  etiqueta: string;
  titulo: string;
  texto?: string;
  slugs: string[];
  /** Frase corta por producto; si falta, el resumen del producto */
  ganchos?: Record<string, string>;
  /** Producto con borde naranja */
  resaltado?: string;
  enlace: { href: string; texto: string };
};

export type DiapositivaConfig = DiapositivaProductoConfig | DiapositivaGrupoConfig;

export const BANNER_INICIO: DiapositivaConfig[] = [
  {
    tipo: "producto",
    slug: "xiaomi-redmi-watch-6-active",
    etiqueta: "Xiaomi Redmi Watch 6 Active",
    titulo: "Contestá llamadas desde la muñeca.",
    texto: 'Pantalla AMOLED de 1.85", hasta 18 días de batería y funciona con Android y con iPhone.',
    colores: [
      { nombre: "Negro", hex: "#151515" },
      { nombre: "Plateado", hex: "#C9CCD1" },
      { nombre: "Naranja", hex: "#F3A47C" },
    ],
    imagen: {
      src: "/inicio/redmi-watch-6-active-colores.webp",
      alt: "Xiaomi Redmi Watch 6 Active en negro, plateado y naranja",
      ancho: 540,
      alto: 381,
    },
  },
  {
    tipo: "producto",
    slug: "honor-choice-infowear-watch-2-pro",
    etiqueta: "HONOR CHOICE Watch 2 Pro",
    titulo: "Se ve de más. Cuesta menos.",
    texto: 'Cuerpo de metal, pantalla AMOLED de casi 2", GPS propio, llamadas y hasta 14 días de batería.',
    colores: [
      { nombre: "Blanco", hex: "#F2F2F2" },
      { nombre: "Negro", hex: "#151515" },
    ],
  },
  {
    tipo: "grupo",
    etiqueta: "Para empezar",
    titulo: "Smartwatch por menos de $40",
    texto: "Funcionan con Android y con iPhone, y miden tu ritmo cardíaco, tu oxígeno y tu sueño.",
    slugs: ["xiaomi-smart-band-11-active", "honor-choice-infowear-watch-2i", "huawei-band-10"],
    enlace: { href: "/relojes", texto: "Ver los relojes" },
  },
  {
    tipo: "grupo",
    etiqueta: "Audífonos",
    titulo: "Tu música, sin el ruido de afuera.",
    slugs: ["xiaomi-redmi-buds-8-lite", "jbl-tws-sense-lite", "jbl-quamtum-100-m2-gaming", "jbl-tune-310c"],
    ganchos: {
      "xiaomi-redmi-buds-8-lite": "Cancelación de ruido de hasta 42 dB y 36 h de batería",
      "jbl-tws-sense-lite": "Oído abierto: escuchás lo que pasa alrededor",
      "jbl-quamtum-100-m2-gaming": "Para jugar, con micrófono",
      "jbl-tune-310c": "Con cable USB-C, sin adaptador",
    },
    resaltado: "xiaomi-redmi-buds-8-lite",
    enlace: { href: "/audifonos", texto: "Ver todos los audífonos" },
  },
];

/** Relojes que queremos impulsar, en este orden (de más a menos ganancia por venta). Los demás disponibles van después. */
export const RELOJES_PRIMERO = [
  "xiaomi-redmi-watch-6-active",
  "xiaomi-smart-band-11-active",
  "xiaomi-redmi-watch-6-lite",
  "honor-choice-infowear-watch-2-pro",
  "huawei-band-10",
  "honor-choice-infowear-watch-2i",
];

/** "¿Cuál es el tuyo? Por menos de $40": para quién es cada uno */
export const RELOJES_MENOS_40: { slug: string; para: string }[] = [
  { slug: "xiaomi-smart-band-11-active", para: "Si querés empezar sin gastar de más" },
  { slug: "honor-choice-infowear-watch-2i", para: "Si vivís pegado al teléfono" },
  { slug: "huawei-band-10", para: "Si lo tuyo es el ejercicio" },
];

/** Todos los slugs que el inicio necesita con detalle (variantes y colores) */
export const SLUGS_INICIO = [
  ...new Set([
    ...BANNER_INICIO.flatMap((d) => (d.tipo === "producto" ? [d.slug] : d.slugs)),
    ...RELOJES_MENOS_40.map((r) => r.slug),
  ]),
];

// ---------------------------------------------------------------------------------------------------------------
// Lo que recibe el banner (ya con precios y disponibilidad del catálogo)

export type ColorTienda = ColorBanner & { disponibilidad: Disponibilidad };

export type ProductoBanner = {
  slug: string;
  nombre: string;
  precio: number;
  efectivo: number;
  imagen: { src: string; alt: string; ancho?: number; alto?: number } | null;
  gancho: string | null;
  disponibilidad: Disponibilidad;
  resaltado: boolean;
};

export type DiapositivaTienda =
  | {
      tipo: "producto";
      etiqueta: string;
      titulo: string;
      texto: string;
      producto: ProductoBanner;
      colores: ColorTienda[];
      /** "Naranja en bodega: entrega en menos de 24 h. Negro y plateado: consultá disponibilidad." */
      textoColores: string;
      fotoPropia: boolean;
    }
  | {
      tipo: "grupo";
      etiqueta: string;
      titulo: string;
      texto: string | null;
      productos: ProductoBanner[];
      enlace: { href: string; texto: string };
    };

const sinTildes = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** "negro, plateado y naranja" */
export function listaY(xs: string[]): string {
  if (xs.length <= 1) return xs.join("");
  return `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}`;
}

const mayuscula = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);

/** Disponibilidad de un color: la mejor entre las variantes de ese color (sin la variante = agotado) */
function disponibilidadColor(p: ProductoDetalle, color: string): Disponibilidad {
  const orden: Disponibilidad[] = ["bodega", "proveedor", "agotado"];
  const deColor = p.variantes.filter((v) => v.color && sinTildes(v.color) === sinTildes(color));
  return deColor.map((v) => v.disponibilidad).sort((a, b) => orden.indexOf(a) - orden.indexOf(b))[0] ?? "agotado";
}

export function textoColores(colores: ColorTienda[]): string {
  const de = (d: Disponibilidad) => colores.filter((c) => c.disponibilidad === d).map((c) => c.nombre.toLowerCase());
  const partes: string[] = [];
  const bodega = de("bodega");
  const proveedor = de("proveedor");
  const agotado = de("agotado");
  if (bodega.length) partes.push(`${mayuscula(listaY(bodega))} en bodega: entrega en menos de 24 h.`);
  if (proveedor.length) partes.push(`${mayuscula(listaY(proveedor))}: recibilo en menos de 48 h.`);
  if (agotado.length) partes.push(`${mayuscula(listaY(agotado))}: consultá disponibilidad.`);
  return partes.join(" ");
}

const efectivo = (precio: number, pct: number) => Math.round(precio * (1 - pct / 100) * 100) / 100;

function aBanner(p: ProductoResumen, pct: number, gancho: string | null, resaltado: boolean): ProductoBanner {
  return {
    slug: p.slug,
    nombre: p.nombre,
    precio: p.precioDesde,
    efectivo: efectivo(p.precioDesde, pct),
    imagen: p.imagen ? { src: p.imagen.url, alt: p.imagen.alt } : null,
    gancho,
    disponibilidad: p.disponibilidad,
    resaltado,
  };
}

/** Arma las diapositivas con el catálogo. Se salta un producto oculto o agotado, y un grupo con menos de 2. */
export function armarBanner(config: DiapositivaConfig[], productos: ProductoDetalle[], pct: number): DiapositivaTienda[] {
  const porSlug = new Map(productos.map((p) => [p.slug, p]));
  const res: DiapositivaTienda[] = [];
  for (const d of config) {
    if (d.tipo === "producto") {
      const p = porSlug.get(d.slug);
      if (!p || p.disponibilidad === "agotado") continue;
      const colores = d.colores.map((c) => ({ ...c, disponibilidad: disponibilidadColor(p, c.nombre) }));
      const producto = aBanner(p, pct, null, false);
      if (d.imagen) producto.imagen = { src: d.imagen.src, alt: d.imagen.alt, ancho: d.imagen.ancho, alto: d.imagen.alto };
      res.push({
        tipo: "producto",
        etiqueta: d.etiqueta,
        titulo: d.titulo,
        texto: d.texto,
        producto,
        colores,
        textoColores: textoColores(colores),
        fotoPropia: Boolean(d.imagen),
      });
    } else {
      const lista = d.slugs
        .map((s) => porSlug.get(s))
        .filter((p): p is ProductoDetalle => Boolean(p) && p!.disponibilidad !== "agotado")
        .map((p) => aBanner(p, pct, d.ganchos?.[p.slug] ?? p.resumen, p.slug === d.resaltado));
      if (lista.length < 2) continue;
      res.push({ tipo: "grupo", etiqueta: d.etiqueta, titulo: d.titulo, texto: d.texto ?? null, productos: lista, enlace: d.enlace });
    }
  }
  return res;
}

/** Relojes disponibles: primero los que impulsamos (en su orden), después los demás por precio */
export function relojesDisponibles(productos: ProductoResumen[]): ProductoResumen[] {
  const relojes = productos.filter((p) => p.categoria === "relojes" && p.disponibilidad !== "agotado");
  const pos = (slug: string) => {
    const i = RELOJES_PRIMERO.indexOf(slug);
    return i === -1 ? RELOJES_PRIMERO.length : i;
  };
  return [...relojes].sort((a, b) => pos(a.slug) - pos(b.slug) || a.precioDesde - b.precioDesde);
}
