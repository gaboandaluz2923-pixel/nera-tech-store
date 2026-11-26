import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BannerCampana } from "@/components/tienda/banner-campana";
import { BarraConfianza } from "@/components/tienda/confianza";
import { mesesCelular, mesesGarantia, textoPlazos } from "@/lib/tienda/garantia";
import { TarjetaProducto } from "@/components/tienda/tarjeta-producto";
import { IconoWhatsApp } from "@/components/tienda/whatsapp-flotante";
import { campanaDestacada, catalogo, combosDestacados, configTienda, productosPorSlugs } from "@/lib/tienda/datos";
import { BannerInicio } from "@/components/tienda/banner-inicio";
import { BANNER_INICIO, RELOJES_MENOS_40, SLUGS_INICIO, armarBanner, relojesDisponibles } from "@/lib/tienda/inicio";
import { CombosInicio } from "@/components/tienda/combos-inicio";
import { CATEGORIAS, dondeContraEntrega, usd } from "@/lib/tienda/formato";
import { enlaceWhatsAppA } from "@/lib/whatsapp";
import { SITE_URL } from "@/lib/url-sitio";

// Perfiles oficiales de Nera Tech (se agregan a los datos para Google)
const REDES = [
  "https://www.instagram.com/neratech.sv/",
  "https://www.tiktok.com/@neratech.sv",
];

export default async function Inicio() {
  const [productos, c, campana, combos, destacados] = await Promise.all([
    catalogo(),
    configTienda(),
    campanaDestacada(),
    combosDestacados(),
    productosPorSlugs(SLUGS_INICIO),
  ]);
  const meses = c.tasaCero.meses;
  const disponibles = productos.filter((p) => p.disponibilidad !== "agotado");

  const masPedidos = (() => {
    const marcados = disponibles.filter((p) =>
      p.colecciones.includes("mas-pedidos"),
    );
    return (marcados.length ? marcados : disponibles).slice(0, 8);
  })();
  const recientes = disponibles
    .filter((p) => p.colecciones.includes("recien-llegado"))
    .slice(0, 4);

  const categorias = CATEGORIAS.map((cat) => {
    const deCat = productos.filter((p) => p.categoria === cat.slug);
    return {
      ...cat,
      cantidad: deCat.length,
      imagen: deCat.find((p) => p.imagen)?.imagen ?? null,
    };
  }).filter((cat) => cat.cantidad > 0);

  // Relojes primero (26 nov 2026): banner en carrusel, todos los relojes disponibles y los de menos de $40
  const banner = armarBanner(BANNER_INICIO, destacados, c.descuentoSinTarjeta);
  const relojes = relojesDisponibles(productos);
  const menos40 = RELOJES_MENOS_40.map((r) => ({ ...r, p: destacados.find((p) => p.slug === r.slug) })).filter(
    (r): r is typeof r & { p: NonNullable<typeof r.p> } => Boolean(r.p) && r.p!.disponibilidad !== "agotado",
  );

  // Datos de la empresa para Google: une el sitio con Instagram, TikTok y Facebook (búsquedas por "Nera Tech")
  const empresaLd = {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: "Nera Tech",
    legalName: "Nera Tech SV, S.A.S. de C.V.",
    url: SITE_URL,
    logo: `${SITE_URL}/marca/logo-claro.png`,
    description:
      "Tienda en línea de celulares y accesorios nuevos y sellados en El Salvador.",
    telephone: c.whatsapp ? `+${c.whatsapp}` : undefined,
    taxID: c.negocio.nit || undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: "San Salvador",
      addressCountry: "SV",
    },
    areaServed: "SV",
    sameAs: REDES,
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 pt-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(empresaLd).replace(/</g, "\\u003c"),
        }}
      />
      {!campana ? <h1 className="sr-only">Relojes inteligentes, celulares y accesorios en El Salvador, con pago al recibir</h1> : null}
      {/* 1. Banner en carrusel: los relojes que impulsamos y los audífonos (lib/tienda/inicio.ts) */}
      <BannerInicio diapositivas={banner} />

      <BarraConfianza
        mesesGarantia={mesesCelular(c.garantia)}
        hasta
        textoGarantia={`Por escrito: ${textoPlazos(c.garantia)}`}
      />

      {/* 2. Todos los relojes disponibles: primero los que impulsamos */}
      {relojes.length ? (
        <section aria-labelledby="t-relojes" id="relojes">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <h2 id="t-relojes" className="text-2xl font-extrabold tracking-tight">
                Elegí tu reloj
              </h2>
              <p className="text-sm text-muted-foreground">
                Funcionan con Android y con iPhone. Los de bodega te llegan en menos de 24 horas.
              </p>
            </div>
            <Link href="/relojes" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {relojes.map((p) => (
              <TarjetaProducto key={p.id} p={p} mesesTasaCero={meses} efectivoPct={c.descuentoSinTarjeta} conResumen />
            ))}
          </div>
        </section>
      ) : null}

      {menos40.length >= 2 ? (
        <section aria-labelledby="t-menos40" className="rounded-2xl bg-marca/10 p-5 sm:p-8">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">Por menos de $40</p>
          <h2 id="t-menos40" className="mt-1 mb-4 text-2xl font-extrabold tracking-tight">
            ¿Cuál es el tuyo?
          </h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {menos40.map(({ slug, para, p }) => (
              <li key={slug}>
                <Link
                  href={`/producto/${slug}`}
                  className="flex items-center gap-3 rounded-xl bg-white p-3 transition-shadow hover:shadow-md sm:flex-col sm:items-start"
                >
                  <span className="relative size-16 shrink-0 sm:aspect-square sm:size-auto sm:w-full">
                    {p.imagen ? (
                      <Image src={p.imagen.url} alt={p.imagen.alt} fill sizes="(min-width: 640px) 300px, 64px" className="object-contain" />
                    ) : null}
                  </span>
                  <span className="flex flex-1 flex-col gap-0.5">
                    <span className="text-sm font-semibold text-primary">{para}</span>
                    <span className="font-semibold">{p.nombre}</span>
                    {p.resumen ? <span className="hidden text-sm text-muted-foreground sm:block">{p.resumen}</span> : null}
                  </span>
                  <span className="text-lg font-extrabold">{usd(p.precioDesde)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            Los tres miden tu ritmo cardíaco, tu oxígeno y tu sueño, y funcionan con Android y con iPhone.
          </p>
        </section>
      ) : null}

      {/* 3. Campaña vigente (ej. Octubre Naranja) y combos */}
      {campana ? (
        <>
          <BannerCampana
            campana={campana.campana}
            p={campana.destacado}
            descuentoSinTarjeta={c.descuentoSinTarjeta}
            mesesTasaCero={meses}
            mesesGarantia={mesesGarantia(c.garantia, campana.destacado.categoria)}
            whatsapp={c.whatsapp}
          />
          <CombosInicio combos={combos} descuentoSinTarjeta={c.descuentoSinTarjeta} />
          {campana.otros.length ? (
            <section aria-labelledby="t-campana-mas">
              <h2 id="t-campana-mas" className="mb-1 text-xl font-bold">
                Más de {campana.campana.nombre}
              </h2>
              <p className="mb-4 text-sm text-muted-foreground">
                Todos con envío gratis a todo el país.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {campana.otros.map((p) => (
                  <TarjetaProducto key={p.id} p={p} mesesTasaCero={meses} />
                ))}
              </div>
            </section>
          ) : null}
        </>
      ) : null}
      {!campana ? <CombosInicio combos={combos} descuentoSinTarjeta={c.descuentoSinTarjeta} /> : null}
      {/* 4. Cómo comprar: el plan de 3 pasos y ayuda por WhatsApp */}
      <section
        aria-labelledby="t-como"
        className="rounded-2xl bg-muted/50 p-6 sm:p-8"
      >
        <h2 id="t-como" className="text-xl font-bold">
          Comprar es así de fácil
        </h2>
        <ol className="mt-5 grid gap-5 sm:grid-cols-3">
          {[
            [
              "Elegí tu equipo",
              "Compará modelos y precios con calma. Si tenés dudas, escribinos.",
            ],
            [
              "Confirmamos tu pedido",
              "Te escribimos por WhatsApp para confirmar dirección y forma de pago.",
            ],
            [
              "Lo recibís y pagás",
              `Te lo entregamos en menos de 48 horas (menos de 24 si está en bodega) y pagás al recibir ${dondeContraEntrega(c.contraEntrega)}.`,
            ],
          ].map(([titulo, texto], i) => (
            <li key={titulo} className="flex gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-marca text-sm font-bold text-white">
                {i + 1}
              </span>
              <span>
                <span className="block font-semibold">{titulo}</span>
                <span className="block text-sm text-muted-foreground">
                  {texto}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <Button
          size="lg"
          className="mt-6 h-12 bg-[#1DA851] px-6 text-base text-white hover:bg-[#178F44]"
          nativeButton={false}
          render={
            <a
              href={enlaceWhatsAppA(c.whatsapp, "Hola, quiero que me ayuden a elegir un reloj. [inicio]")}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
        >
          <IconoWhatsApp className="size-5" />
          ¿Dudas? Te ayudamos a elegir
        </Button>
      </section>

      {/* 5. Todo lo demás: categorías, lo más pedido y lo recién llegado */}
      {categorias.length > 1 ? (
        <section aria-labelledby="t-categorias">
          <h2 id="t-categorias" className="text-xl font-bold">
            Celulares, audífonos y más
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">Con la misma garantía y pago al recibir.</p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {categorias.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/${cat.slug}`}
                  className="flex items-center gap-3 rounded-xl border p-3 transition-shadow hover:shadow-md"
                >
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-white">
                    {cat.imagen ? (
                      <Image
                        src={cat.imagen.url}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-contain p-1"
                      />
                    ) : null}
                  </span>
                  <span>
                    <span className="block font-semibold">{cat.nombre}</span>
                    <span className="block text-xs text-muted-foreground">
                      {cat.cantidad} productos
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Lo más pedido */}
      {masPedidos.length ? (
        <section aria-labelledby="t-mas-pedidos">
          <div className="mb-4 flex items-end justify-between">
            <h2 id="t-mas-pedidos" className="text-xl font-bold">
              Los más pedidos
            </h2>
            <Link
              href="/celulares"
              className="text-sm font-medium text-primary hover:underline"
            >
              Ver todos
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {masPedidos.map((p, i) => (
              <TarjetaProducto
                key={p.id}
                p={p}
                mesesTasaCero={meses}
                prioridad={i < 2}
              />
            ))}
          </div>
        </section>
      ) : null}


      {recientes.length ? (
        <section aria-labelledby="t-recientes">
          <h2 id="t-recientes" className="mb-4 text-xl font-bold">
            Recién llegados
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {recientes.map((p) => (
              <TarjetaProducto key={p.id} p={p} mesesTasaCero={meses} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
