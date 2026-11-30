"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";


const nav: [string, string][] = [
  ["Servicios", "/#servicios"],
  ["Portafolio", "/#demostraciones"],
  ["Precios", "/#precios"],
  ["Proceso", "/#proceso"],
  ["Contacto", "/#cotizar"]
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [js, setJs] = useState(false);
  useEffect(() => setJs(true), []);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  const close = () => setOpen(false);
  return (
    <header className="masthead">
      <div className="container masthead-row">
        <Link className="wordmark" href="/" onClick={close} aria-label="Naatia, inicio">
          <img src="/logo-naatia-192.webp" alt="" width={48} height={48} />
          <span>Naatia</span>
        </Link>
        <nav className={open ? "nav is-open" : "nav"} id="menu-principal" aria-label="Principal" data-js={js ? "" : undefined}>
          <ul>
            {nav.map(([name, href]) => <li key={name}><Link href={href} onClick={close}>{name}</Link></li>)}
          </ul>
        </nav>
        <Link className="btn btn-primary masthead-cta" href="/#cotizar" onClick={close}>Cotizar</Link>
        <button ref={toggle} className="nav-toggle" data-js={js ? "" : undefined} type="button" aria-expanded={open} aria-controls="menu-principal" onClick={() => setOpen((x) => !x)}>
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>
    </header>
  );
}
