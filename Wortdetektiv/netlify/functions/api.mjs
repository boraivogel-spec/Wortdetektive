
import pg from 'pg';
import {createHandler} from '../handler.mjs';

let db = null;

const databaseUrl = process.env.DATABASE_URL;
const adminPassword = process.env.ADMIN_PASSWORD;
const databaseCa = process.env.DATABASE_CA;

if (databaseUrl && databaseCa) {
    try {
        let url = new URL(databaseUrl);

        for (let k of ['sslmode','sslcert','sslkey','sslrootcert','ssl']) {
            url.searchParams.delete(k);
        }

        db = new pg.Pool({
            connectionString: url.toString(),
            max: 3,
            connectionTimeoutMillis: 5000,
            statement_timeout: 8000,
            ssl: {
                rejectUnauthorized: true,
                ca: databaseCa.replace(/\\n/g, '\n').trim()
            }
        });
    } catch {
        console.error('Datenbank-Konfiguration ungültig');
    }
}

export default async (req, context) => {
    console.log('WORTDETEKTIVE DIAGNOSE', {
        databaseUrlVorhanden: Boolean(databaseUrl),
        datenbankInitialisiert: Boolean(db),
        zertifikatVorhanden: Boolean(databaseCa),
        adminPasswortVorhanden: Boolean(adminPassword),
        adminPasswortLangGenug: Boolean(adminPassword && adminPassword.length >= 14)
    });

    return createHandler(db, adminPassword)(req, context);
};
