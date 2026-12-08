import express from 'express';
import cors from 'cors';
import { pool } from './config/database.ts';
// import { db } from './firebase/firebase.ts';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
// todo: Firebase intentionally disabled for now

// app.get('/api/rtdb-test', async (req, res) => {
//   const snapshot = await db.ref('health').once('value');
//   res.json({
//     ok: true,
//     value: snapshot.val()
//   });
// });

// app.get('/api/start', (req, res) => {
//   res.json({
//     message: 'TenantSync API is alive 🚀'
//   });
// });

// app.listen(PORT, () => {
//   console.log(`TenantSync API running on http://localhost:${PORT}`);
// });

app.get('/api/db-test', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT 1 AS connected');

        res.json({
            success: true,
            data: rows
        });
    } catch (error) {
        console.error('Database connection failed:', error);

        res.status(500).json({
            success: false,
            message: 'Database connection failed'
        });
    }
});

app.listen(PORT, () => {
  console.log(`TenantSync API running on http://localhost:${PORT}`);
});
