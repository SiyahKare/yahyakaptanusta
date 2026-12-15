import { Pool } from "pg";

const g = globalThis as unknown as { pool?: Pool; hazir?: Promise<unknown> };

const SEMA = `
create table if not exists ustalar(
  id serial primary key, ad text not null, tel text not null,
  hizmetler text not null default '', oran int not null default 15
);
create table if not exists talepler(
  id serial primary key, tarih timestamptz not null default now(),
  hizmet text not null, ilce text not null, zaman text not null default '',
  detay text not null default '', ad text not null, tel text not null,
  kaynak text not null default '', durum text not null default 'yeni',
  usta_id int references ustalar(id), fiyat int, komisyon int,
  odendi boolean not null default false, notu text not null default ''
);`;

export async function sorgu<T = Record<string, any>>(sql: string, degerler: unknown[] = []): Promise<T[]> {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL tanımlı değil");
  g.pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3 });
  g.hazir ??= g.pool.query(SEMA).catch((e) => { g.hazir = undefined; throw e; });
  await g.hazir;
  return (await g.pool.query(sql, degerler)).rows as T[];
}
