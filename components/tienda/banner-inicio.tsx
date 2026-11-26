"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { DiapositivaTienda, ProductoBanner } from "@/lib/tienda/inicio";
import { usd } from "@/lib/tienda/formato";

// Banner del inicio en carrusel (26 nov 2026): cada diapositiva es un reloj con sus colores o un grupo de productos.
// Cambia solo cada 6 segundos hasta que la persona toca algo; no se mueve solo si el teléfono pide menos movimiento.
// Todas las diapositivas están en la misma celda de la cuadrícula: el banner no cambia de alto al pasar de una a otra.

const SEGUNDOS = 6;

export function BannerInicio({ diapositivas }: { diapositivas: DiapositivaTienda[] }) {
  const total = diapositivas.length;
  const [actual, setActual] = useState(0);
  const [pausa, setPausa] = useState(false);
  const toque = useRef<number | null>(null);

  useEffect(() => {
    if (pausa || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActual((i) => (i + 1) % total), SEGUNDOS * 1000);
    return () => clearInterval(t);
  }, [pausa, total]);

  if (!total) return null;
  const ir = (i: number) => {
    setPausa(true);
    setActual(((i % total) + total) % total);
  };

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Destacados"
      className="rounded-2xl bg-marca-oscuro p-5 text-white sm:p-8"
      onMouseEnter={() => setPausa(true)}
      onFocusCapture={() => setPausa(true)}
      onTouchStart={(e) => {
        toque.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const x0 = toque.current;
        const x1 = e.changedTouches[0]?.clientX;
        toque.current = null;
        if (x0 == null || x1 == null || Math.abs(x1 - x0) < 50) return;
        ir(actual + (x1 < x0 ? 1 : -1));
      }}
    >
      <div className="grid">
        {diapositivas.map((d, i) => {
          const activa = i === actual;
          return (
            <div
              key={i}
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${total}: ${d.titulo}`}
              aria-hidden={!activa}
              inert={!activa}
              className={`[grid-area:1/1] transition-opacity duration-500 ${activa ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              {d.tipo === "producto" ? <DiapositivaProducto d={d} primera={i === 0} /> : <DiapositivaGrupo d={d} />}
            </div>
          );
        })}
      </div>

      {total > 1 ? (
        <div className="mt-4 flex items-center justify-between gap-3">
          <BotonFlecha etiqueta="Anterior" onClick={() => ir(actual - 1)} izquierda />
          <div className="flex items-center">
            {diapositivas.map((d, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ver ${d.titulo}`}
                aria-current={i === actual}
                onClick={() => ir(i)}
                className="flex h-11 w-9 items-center justify-center"
              >
                <span className={`block h-2 rounded-full transition-all ${i === actual ? "w-6 bg-white" : "w-2 bg-white/40"}`} />
              </button>
            ))}
          </div>
          <BotonFlecha etiqueta="Siguiente" onClick={() => ir(actual + 1)} />
        </div>
      ) : null}
    </section>
  );
}

function BotonFlecha({ etiqueta, onClick, izquierda = false }: { etiqueta: string; onClick: () => void; izquierda?: boolean }) {
  return (
    <button
      type="button"
      aria-label={etiqueta}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-full border border-white/25 transition-colors hover:bg-white/10"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={izquierda ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}

function Etiqueta({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold tracking-widest text-[#FF8A3D] uppercase">{children}</p>;
}

const tituloClase = "text-3xl leading-[1.06] font-extrabold tracking-tight sm:text-5xl";

function DiapositivaProducto({ d, primera }: { d: Extract<DiapositivaTienda, { tipo: "producto" }>; primera: boolean }) {
  const p = d.producto;
  return (
    <div className="grid items-center gap-5 sm:grid-cols-2 sm:gap-8">
      <div className="flex flex-col gap-3">
        <Etiqueta>{d.etiqueta}</Etiqueta>
        <h2 className={tituloClase}>{d.titulo}</h2>
        <p className="hidden text-white/80 sm:block sm:text-lg">{d.texto}</p>
        <p className="flex items-baseline gap-2.5">
          <span className="text-3xl font-extrabold">{usd(p.precio)}</span>
          <span className="text-sm text-white/80">{usd(p.efectivo)} pagando en efectivo</span>
        </p>
        <ul aria-label="Colores" className="flex flex-wrap gap-2 text-sm">
          {d.colores.map((c) => (
            <li key={c.nombre} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
              <span className="size-3 rounded-full border border-white/40" style={{ background: c.hex }} aria-hidden="true" />
              {c.nombre}
            </li>
          ))}
        </ul>
        <p className="text-sm text-white/80">{d.textoColores}</p>
        <Link
          href={`/producto/${p.slug}`}
          className="mt-1 inline-flex h-12 items-center justify-center self-start rounded-lg bg-primary px-6 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Comprar · {usd(p.precio)}
        </Link>
      </div>
      <Link href={`/producto/${p.slug}`} className="relative flex min-h-48 items-center justify-center rounded-xl bg-white p-3 sm:min-h-72" tabIndex={-1} aria-hidden="true">
        {p.imagen ? (
          d.fotoPropia && p.imagen.ancho && p.imagen.alto ? (
            <Image
              src={p.imagen.src}
              alt={p.imagen.alt}
              width={p.imagen.ancho}
              height={p.imagen.alto}
              sizes="(min-width: 640px) 520px, 90vw"
              className="h-auto max-h-48 w-full max-w-[560px] object-contain sm:max-h-none"
              priority={primera}
            />
          ) : (
            <Image src={p.imagen.src} alt={p.imagen.alt} fill sizes="(min-width: 640px) 520px, 90vw" className="object-contain p-3" priority={primera} />
          )
        ) : null}
      </Link>
    </div>
  );
}

function DiapositivaGrupo({ d }: { d: Extract<DiapositivaTienda, { tipo: "grupo" }> }) {
  const cuatro = d.productos.length >= 4;
  return (
    <div className="flex flex-col gap-3">
      <Etiqueta>{d.etiqueta}</Etiqueta>
      <h2 className={tituloClase}>{d.titulo}</h2>
      {d.texto ? <p className="hidden text-white/80 sm:block sm:text-lg">{d.texto}</p> : null}
      <div className={`mt-1 grid gap-2.5 ${cuatro ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}>
        {d.productos.map((p) => (
          <TarjetaBanner key={p.slug} p={p} />
        ))}
      </div>
      <Link
        href={d.enlace.href}
        className="mt-1 inline-flex h-12 items-center justify-center self-start rounded-lg bg-primary px-6 text-base font-bold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        {d.enlace.texto}
      </Link>
    </div>
  );
}

function TarjetaBanner({ p }: { p: ProductoBanner }) {
  return (
    <Link
      href={`/producto/${p.slug}`}
      className={`flex flex-col gap-1 rounded-xl bg-white p-2.5 text-foreground sm:p-3 ${p.resaltado ? "ring-3 ring-[#FF8A3D] ring-inset" : ""}`}
    >
      <span className={`self-start whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10px] font-semibold sm:px-2 sm:text-[11px] ${p.disponibilidad === "bodega" ? "bg-green-50 text-green-800" : "bg-muted text-muted-foreground"}`}>
        {p.disponibilidad === "bodega" ? "Llega en 24 h" : "Llega en 48 h"}
      </span>
      <span className="relative block h-24 w-full sm:h-40">
        {p.imagen ? <Image src={p.imagen.src} alt={p.imagen.alt} fill sizes="(min-width: 640px) 220px, 40vw" className="object-contain p-1" /> : null}
      </span>
      <span className="line-clamp-2 text-[13px] leading-snug font-semibold sm:text-sm">{p.nombre}</span>
      {p.gancho ? <span className="hidden text-xs leading-snug text-muted-foreground sm:line-clamp-2">{p.gancho}</span> : null}
      <span className="mt-auto text-lg font-extrabold">{usd(p.precio)}</span>
    </Link>
  );
}
