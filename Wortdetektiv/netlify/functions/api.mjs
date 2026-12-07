import pg from 'pg';
import { X509Certificate } from 'node:crypto';
import { createHandler } from '../handler.mjs';

let db = null;
const databaseUrl = process.env.DATABASE_URL;
const adminPassword = process.env.ADMIN_PASSWORD;
const databaseCa = process.env.DATABASE_CA;

if (databaseUrl && databaseCa) {
  try {
    const url = new URL(databaseUrl);

    for (const k of ['sslmode', 'sslcert', 'sslkey', 'sslrootcert', 'ssl']) {
      url.searchParams.delete(k);
    }

    const certificates = databaseCa.match(
      /-----BEGIN CERTIFICATE-----([\s\S]*?)-----END CERTIFICATE-----/g
    );

    if (!certificates) throw new Error('Invalid CA');

    const ca = certificates.map(cert => {
      const body = cert
        .replace('-----BEGIN CERTIFICATE-----', '')
        .replace('-----END CERTIFICATE-----', '')
        .replace(/\\n/g, '')
        .replace(/\s/g, '');

      const pem = '-----BEGIN CERTIFICATE-----\n'
        + body.match(/.{1,64}/g).join('\n')
        + '\n-----END CERTIFICATE-----\n';

      new X509Certificate(pem);
      return pem;
    });

    db = new pg.Pool({
      connectionString: url.toString(),
      max: 3,
      connectionTimeoutMillis: 5000,
      statement_timeout: 8000,
      ssl: { rejectUnauthorized: true, ca }
    });

    db.on('error', e => console.error('Database pool error', e.code || e.name));
    console.log('Database CA loaded');

  } catch {
    console.error('Database configuration invalid (URL or CA)');
  }
} else {
  console.error('DATABASE_URL or DATABASE_CA missing');
}

export default createHandler(db, adminPassword);
