import mysql, { type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";

export interface InquiryRecordInput {
  source: string;
  name: string;
  email: string;
  phone: string;
  treatment: string;
  message: string;
}

export interface InquiryRow extends RowDataPacket {
  id: number;
  source: string;
  name: string;
  email: string;
  phone: string;
  treatment: string;
  message: string;
  email_sent: number;
  email_error: string | null;
  created_at: string;
}

export class DbConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DbConfigError";
  }
}

const globalForDb = globalThis as typeof globalThis & {
  __foreverSmilesMysqlPool?: Pool;
  __foreverSmilesTablesInit?: Promise<void>;
};

export function isDatabaseConfigured(): boolean {
  if (process.env.DATABASE_URL?.trim()) return true;
  return Boolean(process.env.MYSQL_USER?.trim() && process.env.MYSQL_DATABASE?.trim());
}

export function getPool(): Pool {
  if (globalForDb.__foreverSmilesMysqlPool) {
    return globalForDb.__foreverSmilesMysqlPool;
  }

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (databaseUrl) {
    const pool = mysql.createPool({
      uri: databaseUrl,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
    globalForDb.__foreverSmilesMysqlPool = pool;
    return pool;
  }

  const host = process.env.MYSQL_HOST?.trim() || "127.0.0.1";
  const port = Number(process.env.MYSQL_PORT || 3306);
  const user = process.env.MYSQL_USER?.trim();
  const password = process.env.MYSQL_PASSWORD ?? "";
  const database = process.env.MYSQL_DATABASE?.trim();

  if (!user || !database) {
    throw new DbConfigError(
      "MySQL is not configured. Set DATABASE_URL or MYSQL_USER and MYSQL_DATABASE in .env.local."
    );
  }

  const pool = mysql.createPool({
    host,
    port,
    user,
    password,
    database,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  globalForDb.__foreverSmilesMysqlPool = pool;
  return pool;
}

export async function closePool(): Promise<void> {
  if (globalForDb.__foreverSmilesMysqlPool) {
    const pool = globalForDb.__foreverSmilesMysqlPool;
    globalForDb.__foreverSmilesMysqlPool = undefined;
    globalForDb.__foreverSmilesTablesInit = undefined;
    await pool.end();
  }
}

export async function ensureDatabaseIfPossible(): Promise<void> {
  if (process.env.DATABASE_URL?.trim()) return;
  const host = process.env.MYSQL_HOST?.trim() || "127.0.0.1";
  const port = Number(process.env.MYSQL_PORT || 3306);
  const user = process.env.MYSQL_USER?.trim();
  const password = process.env.MYSQL_PASSWORD ?? "";
  const database = process.env.MYSQL_DATABASE?.trim();
  if (!user || !database) return;

  const conn = await mysql.createConnection({ host, port, user, password }).catch(() => null);
  if (!conn) return;
  try {
    const escapedDb = database.replace(/`/g, "``");
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${escapedDb}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } finally {
    await conn.end().catch(() => undefined);
  }
}

export async function ensureTables(): Promise<void> {
  if (!globalForDb.__foreverSmilesTablesInit) {
    const pool = getPool();
    globalForDb.__foreverSmilesTablesInit = (async () => {
      await pool.execute(`
        CREATE TABLE IF NOT EXISTS inquiries (
          id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
          source VARCHAR(64) NOT NULL DEFAULT 'website',
          name VARCHAR(150) NOT NULL,
          email VARCHAR(255) NOT NULL,
          phone VARCHAR(40) NOT NULL,
          treatment VARCHAR(120) NOT NULL DEFAULT '',
          message TEXT NOT NULL,
          email_sent TINYINT(1) NOT NULL DEFAULT 0,
          email_error TEXT NULL,
          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (id),
          KEY idx_inquiries_created_at (created_at),
          KEY idx_inquiries_email (email)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.execute(`
        CREATE TABLE IF NOT EXISTS blogs (
          id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
          slug VARCHAR(255) NOT NULL,
          title VARCHAR(500) NOT NULL,
          excerpt TEXT NOT NULL,
          author_name VARCHAR(150) NOT NULL DEFAULT 'Foreversmiles',
          author_avatar VARCHAR(500) NOT NULL DEFAULT '/assets/images/user.jpg',
          date_text VARCHAR(100) NOT NULL,
          datetime_iso VARCHAR(64) NOT NULL,
          hero_image VARCHAR(500) NOT NULL DEFAULT '',
          hero_alt VARCHAR(500) NOT NULL DEFAULT '',
          body_html LONGTEXT NOT NULL,
          toc_json LONGTEXT NOT NULL,
          faq_title VARCHAR(255) NOT NULL DEFAULT 'FAQ',
          faq_subtitle VARCHAR(500) NOT NULL DEFAULT '',
          faqs_json LONGTEXT NULL,
          is_published TINYINT(1) NOT NULL DEFAULT 1,
          view_count INT UNSIGNED NOT NULL DEFAULT 0,
          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (id),
          UNIQUE KEY uq_blogs_slug (slug),
          KEY idx_blogs_published (is_published, created_at)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      const [viewCol] = await pool.query<RowDataPacket[]>(
        `SHOW COLUMNS FROM blogs LIKE 'view_count'`
      );
      if (viewCol.length === 0) {
        await pool.execute(
          `ALTER TABLE blogs ADD COLUMN view_count INT UNSIGNED NOT NULL DEFAULT 0 AFTER is_published`
        );
      }

      const [faqCol] = await pool.query<RowDataPacket[]>(
        `SHOW COLUMNS FROM blogs LIKE 'faqs_json'`
      );
      if (faqCol.length === 0) {
        await pool.execute(
          `ALTER TABLE blogs ADD COLUMN faq_title VARCHAR(255) NOT NULL DEFAULT 'FAQ' AFTER toc_json, ADD COLUMN faq_subtitle VARCHAR(500) NOT NULL DEFAULT '' AFTER faq_title, ADD COLUMN faqs_json LONGTEXT NULL AFTER faq_subtitle`
        );
      }

      await pool.execute(`
        CREATE TABLE IF NOT EXISTS seo_pages (
          id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
          slug VARCHAR(255) NOT NULL,
          route VARCHAR(255) NOT NULL,
          title VARCHAR(500) NOT NULL DEFAULT '',
          description TEXT NOT NULL,
          canonical VARCHAR(500) NOT NULL DEFAULT '',
          robots VARCHAR(120) NOT NULL DEFAULT '',
          og_title VARCHAR(500) NOT NULL DEFAULT '',
          og_description TEXT NOT NULL,
          og_image VARCHAR(500) NOT NULL DEFAULT '',
          twitter_title VARCHAR(500) NOT NULL DEFAULT '',
          twitter_description TEXT NOT NULL,
          json_ld LONGTEXT NOT NULL,
          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (id),
          UNIQUE KEY uq_seo_slug (slug),
          KEY idx_seo_route (route)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.execute(`
        CREATE TABLE IF NOT EXISTS site_settings (
          setting_key VARCHAR(100) NOT NULL,
          setting_value LONGTEXT NOT NULL,
          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (setting_key)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.execute(`
        CREATE TABLE IF NOT EXISTS pages_content (
          id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
          slug VARCHAR(255) NOT NULL,
          route VARCHAR(255) NOT NULL,
          page_name VARCHAR(255) NOT NULL,
          category VARCHAR(64) NOT NULL DEFAULT 'core',
          content_json LONGTEXT NOT NULL,
          is_published TINYINT(1) NOT NULL DEFAULT 1,
          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (id),
          UNIQUE KEY uq_pages_slug (slug),
          KEY idx_pages_category (category)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);
    })().catch((err) => {
      globalForDb.__foreverSmilesTablesInit = undefined;
      throw err;
    });
  }
  await globalForDb.__foreverSmilesTablesInit;
}

export async function insertInquiry(input: InquiryRecordInput): Promise<number> {
  const pool = getPool();
  await ensureTables();

  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO inquiries (source, name, email, phone, treatment, message, email_sent)
     VALUES (?, ?, ?, ?, ?, ?, 0)`,
    [
      input.source.slice(0, 64),
      input.name.slice(0, 150),
      input.email.slice(0, 255),
      input.phone.slice(0, 40),
      input.treatment.slice(0, 120),
      input.message,
    ]
  );

  return result.insertId;
}

export async function markInquiryEmailStatus(
  id: number,
  sent: boolean,
  errorMessage?: string
): Promise<void> {
  const pool = getPool();
  await pool.execute(
    `UPDATE inquiries SET email_sent = ?, email_error = ? WHERE id = ?`,
    [sent ? 1 : 0, errorMessage ? errorMessage.slice(0, 1000) : null, id]
  );
}

export async function listInquiries(limit = 100): Promise<InquiryRow[]> {
  const pool = getPool();
  await ensureTables();
  const safeLimit = Math.max(1, Math.min(500, Math.floor(limit)));
  const [rows] = await pool.query<InquiryRow[]>(
    `SELECT id, source, name, email, phone, treatment, message, email_sent, email_error, created_at
     FROM inquiries ORDER BY created_at DESC LIMIT ${safeLimit}`
  );
  return rows;
}
