import mysql from 'mysql2/promise';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import 'dotenv/config';

function requiredEnv(name: string): string {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }

    return value;
}

export const pool = mysql.createPool({
    host: requiredEnv('DB_HOST'),
    port: Number(process.env.DB_PORT || 3306),
    user: requiredEnv('DB_USER'),
    password: requiredEnv('DB_PASSWORD'),
    database: requiredEnv('DB_NAME'),

    ssl: {
        ca: readFileSync(resolve(process.cwd(), 'certs/mysql-ca.pem'), 'utf8'),
        rejectUnauthorized: true
    },

    waitForConnections: true,
    connectionLimit: 10
});