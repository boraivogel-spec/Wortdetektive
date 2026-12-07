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

        if (!certificates) {
            throw new Error('Zertifikat fehlt oder ist unvollständig');
        }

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
            ssl: {
                rejectUnauthorized: true,
                ca
            }
        });

        console.log('Zertifikat erfolgreich eingelesen');

    } catch (e) {
        console.error('Datenbank-Konfiguration:', e.message);
    }
}

export default createHandler(db, adminPassword);
