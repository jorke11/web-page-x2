'use client';

import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';

// Mini tienda de llaveros navideños. Cada llavero es una imagen base (generica, con la cara en magenta liso) y el logo se
// superpone automaticamente sobre esa cara: cx/cy/r son el centro y el radio de la cara, en % de la imagen
// (ver public/llaveros/meta.json). Para otro logo basta cambiar LOGO_SRC.
const LOGO_SRC = '/logo.png';
const WHATSAPP = '573104864748';
const CART_KEY = 'x2-llaveros-cart';

type Keychain = {
  id: string;
  name: string;
  description: string;
  price: number; // COP -- ajustar aqui
  image: string;
  cx: number;
  cy: number;
  r: number;
};

const KEYCHAINS: Keychain[] = [
  {
    id: 'redondo-cinta',
    name: 'Acrílico con cinta',
    description: 'Disco acrílico con cinta roja y verde.',
    price: 15000,
    image: '/llaveros/redondo-cinta-base.png',
    cx: 49.61,
    cy: 65.13,
    r: 20.99,
  },
  {
    id: 'bola-navidena',
    name: 'Bola navideña',
    description: 'Bola dorada con ramita de pino.',
    price: 15000,
    image: '/llaveros/bola-navidena-base.png',
    cx: 49.91,
    cy: 69.86,
    r: 19.92,
  },
  {
    id: 'estrella-nieve',
    name: 'Copo de nieve',
    description: 'Copo plateado con lazo azul.',
    price: 18000,
    image: '/llaveros/estrella-nieve-base.png',
    cx: 49.77,
    cy: 63.91,
    r: 14.71,
  },
];

const money = (n: number) => `$${n.toLocaleString('es-CO')}`;

function KeychainImage({ item, className = '' }: { item: Keychain; className?: string }) {
  const size = item.r * 2 * 1.03; // un poco mas grande para cubrir el borde del magenta
  return (
    <div className={`relative aspect-square overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.image} alt={`Llavero ${item.name} con logo X2`} className="absolute inset-0 h-full w-full" />
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full"
        style={{ left: `${item.cx}%`, top: `${item.cy}%`, width: `${size}%`, height: `${size}%` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO_SRC} alt="Logo X2" className="h-full w-full" />
        {/* brillo suave para integrar el logo con la pieza */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{ background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.28), rgba(255,255,255,0) 55%)' }}
        />
      </div>
    </div>
  );
}

export default function KeychainShop() {
  const [selectedId, setSelectedId] = useState(KEYCHAINS[0].id);
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState<Record<string, number>>({});

  // El carrito guardado se lee despues del primer render (evita diferencias entre servidor y cliente al hidratar).
  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      try {
        const saved = localStorage.getItem(CART_KEY);
        if (active && saved) setCart(JSON.parse(saved));
      } catch {
        /* sin almacenamiento: el carrito vive solo en la sesion */
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const save = (next: Record<string, number>) => {
    setCart(next);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(next));
    } catch {
      /* ignorar */
    }
  };

  const selected = KEYCHAINS.find((k) => k.id === selectedId) ?? KEYCHAINS[0];
  const lines = KEYCHAINS.filter((k) => cart[k.id] > 0).map((k) => ({ ...k, qty: cart[k.id] }));
  const total = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);

  const add = () => {
    save({ ...cart, [selected.id]: (cart[selected.id] || 0) + qty });
    setQty(1);
  };
  const setLineQty = (id: string, value: number) => {
    const next = { ...cart };
    if (value <= 0) delete next[id];
    else next[id] = value;
    save(next);
  };

  const orderUrl = () => {
    const detail = lines.map((l) => `• ${l.qty} x Llavero ${l.name} (${money(l.price * l.qty)})`).join('\n');
    const text = `Hola, quiero pedir llaveros navideños X2:\n${detail}\nTotal: ${money(total)}\n¿Me confirmas disponibilidad y envío?`;
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  };

  return (
    <aside
      aria-label="Llaveros navideños"
      className="rounded-2xl border border-white/10 bg-white/5 p-4 text-white shadow-xl backdrop-blur"
    >
      <div className="flex items-center justify-between">
        <div>
          <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-red-200">
            NAVIDAD
          </span>
          <h2 className="mt-1 text-lg font-bold leading-tight">Llaveros con tu logo X2</h2>
        </div>
        <div className="relative" aria-label={`${count} en el carrito`}>
          <ShoppingCart className="h-5 w-5 text-gray-300" />
          {count > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold">
              {count}
            </span>
          )}
        </div>
      </div>

      <KeychainImage item={selected} className="mt-3 rounded-xl bg-gray-100" />
      <p className="mt-2 text-sm font-semibold">
        {selected.name} <span className="font-normal text-gray-300">· {money(selected.price)}</span>
      </p>
      <p className="text-xs text-gray-400">{selected.description}</p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {KEYCHAINS.map((k) => (
          <button
            key={k.id}
            type="button"
            onClick={() => setSelectedId(k.id)}
            aria-label={`Elegir ${k.name}`}
            aria-pressed={k.id === selectedId}
            className={`overflow-hidden rounded-lg border-2 transition ${
              k.id === selectedId ? 'border-blue-400' : 'border-transparent opacity-70 hover:opacity-100'
            }`}
          >
            <KeychainImage item={k} className="bg-gray-100" />
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex items-center rounded-lg border border-white/15">
          <button type="button" aria-label="Menos" onClick={() => setQty(Math.max(1, qty - 1))} className="p-2 hover:bg-white/10">
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-7 text-center text-sm">{qty}</span>
          <button type="button" aria-label="Más" onClick={() => setQty(Math.min(99, qty + 1))} className="p-2 hover:bg-white/10">
            <Plus className="h-4 w-4" />
          </button>
        </div>
        <button
          type="button"
          onClick={add}
          className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium transition-colors hover:bg-blue-500"
        >
          Agregar al carrito
        </button>
      </div>

      {lines.length > 0 && (
        <div className="mt-4 border-t border-white/10 pt-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Tu carrito</p>
          <ul className="mt-2 space-y-2">
            {lines.map((l) => (
              <li key={l.id} className="flex items-center gap-2 text-sm">
                <span className="flex-1 truncate">{l.name}</span>
                <div className="flex items-center rounded-md border border-white/15">
                  <button type="button" aria-label="Menos" onClick={() => setLineQty(l.id, l.qty - 1)} className="p-1 hover:bg-white/10">
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center text-xs">{l.qty}</span>
                  <button type="button" aria-label="Más" onClick={() => setLineQty(l.id, l.qty + 1)} className="p-1 hover:bg-white/10">
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <span className="w-16 text-right text-xs text-gray-300">{money(l.price * l.qty)}</span>
                <button type="button" aria-label={`Quitar ${l.name}`} onClick={() => setLineQty(l.id, 0)} className="text-gray-400 hover:text-red-300">
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between text-sm font-semibold">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
          <a
            href={orderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-lg bg-[#25D366] px-3 py-2 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Pedir por WhatsApp
          </a>
        </div>
      )}
    </aside>
  );
}
