import { neon } from "@neondatabase/serverless";

/** Accès à la base Postgres (Neon). Uniquement côté serveur. */
export function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL manquant");
  return neon(url);
}

export type OrderStatus = "paid" | "shipped" | "delivered" | "cancelled" | "refunded";

export interface OrderRow {
  id: number;
  number: string;
  stripe_session_id: string;
  stripe_payment_intent: string | null;
  email: string;
  name: string | null;
  phone: string | null;
  shipping: Record<string, unknown> | null;
  items: Array<{ sku: string; name: string; description?: string; quantity: number; unitAmount: number; kind: string }>;
  subtotal: number;
  discount: number;
  shipping_amount: number;
  total: number;
  currency: string;
  status: OrderStatus;
  tracking_number: string | null;
  tracking_url: string | null;
  carrier: string | null;
  shipped_at: string | null;
  created_at: string;
  notes: string | null;
  country: string | null;
  lang?: string | null;
  site?: string | null;
}

export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  number TEXT UNIQUE NOT NULL,
  stripe_session_id TEXT UNIQUE NOT NULL,
  stripe_payment_intent TEXT,
  email TEXT NOT NULL,
  name TEXT,
  phone TEXT,
  shipping JSONB,
  items JSONB NOT NULL,
  subtotal INTEGER NOT NULL,
  discount INTEGER NOT NULL DEFAULT 0,
  shipping_amount INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'eur',
  status TEXT NOT NULL DEFAULT 'paid',
  tracking_number TEXT,
  tracking_url TEXT,
  carrier TEXT,
  shipped_at TIMESTAMPTZ,
  notes TEXT,
  country TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS orders_email_idx ON orders (lower(email));
CREATE INDEX IF NOT EXISTS orders_created_idx ON orders (created_at DESC);
CREATE SEQUENCE IF NOT EXISTS order_number_seq START 1001;

CREATE TABLE IF NOT EXISTS order_events (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  payload JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS stripe_events (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  received_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  ip TEXT,
  user_agent TEXT
);

CREATE TABLE IF NOT EXISTS login_attempts (
  id SERIAL PRIMARY KEY,
  ip TEXT NOT NULL,
  ok BOOLEAN NOT NULL,
  at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS login_attempts_ip_idx ON login_attempts (ip, at DESC);

CREATE TABLE IF NOT EXISTS hits (
  id BIGSERIAL PRIMARY KEY,
  type TEXT NOT NULL,
  sid TEXT NOT NULL,
  path TEXT,
  ref TEXT,
  source TEXT,
  value INTEGER,
  ua_mobile BOOLEAN,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE hits ADD COLUMN IF NOT EXISTS ua TEXT;
ALTER TABLE hits ADD COLUMN IF NOT EXISTS lang TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS lang TEXT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS site TEXT;
CREATE INDEX IF NOT EXISTS hits_created_idx ON hits (created_at DESC);
CREATE INDEX IF NOT EXISTS hits_type_idx ON hits (type, created_at DESC);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  name TEXT,
  email TEXT NOT NULL,
  order_number TEXT,
  message TEXT NOT NULL,
  ip TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
`;

let schemaReady: Promise<void> | null = null;
/** Crée les tables si besoin (idempotent, exécuté une fois par instance serveur). */
export function ensureSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      const q = sql();
      for (const stmt of SCHEMA_SQL.split(";").map((s) => s.trim()).filter(Boolean)) {
        await q.query(stmt);
      }
    })().catch((e) => { schemaReady = null; throw e; });
  }
  return schemaReady;
}

export async function nextOrderNumber(): Promise<string> {
  const q = sql();
  const rows = (await q.query("SELECT nextval('order_number_seq') AS n")) as Array<{ n: string | number }>;
  return `PC-${rows[0].n}`;
}
