import pg from 'pg';
import {createHandler} from '../handler.mjs';
let db=null;
if(process.env.DATABASE_URL){try{let url=new URL(process.env.DATABASE_URL);for(let k of ['sslmode','sslcert','sslkey','sslrootcert','ssl'])url.searchParams.delete(k);db=new pg.Pool({connectionString:url.toString(),max:3,connectionTimeoutMillis:5000,statement_timeout:8000,ssl:{rejectUnauthorized:true}})}catch{console.error('Ungültige DATABASE_URL')}}
export default createHandler(db,process.env.ADMIN_PASSWORD);
