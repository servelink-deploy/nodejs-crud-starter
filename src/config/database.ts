import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL n\'est pas définie dans les variables d\'environnement');
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  ssl: {
    rejectUnauthorized: false
  }
});

pool.on('error', (err) => {
  console.error('Erreur inattendue du client PostgreSQL', err);
  process.exit(-1);
});

export const initDatabase = async (): Promise<void> => {
  let client;
  try {
    client = await pool.connect();
    console.log('✓ Connexion à la base de données établie');

    const tableExists = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public' 
        AND table_name = 'users_nodejs'
      );
    `);

    if (!tableExists.rows[0].exists) {
      console.log('→ Création de la table users_nodejs...');
      await client.query(`
        CREATE TABLE users_nodejs (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) UNIQUE NOT NULL,
          phone VARCHAR(50),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      console.log('✓ Table users_nodejs créée');
    } else {
      console.log('✓ Table users_nodejs existe déjà');
    }

    await client.query(`
      CREATE INDEX IF NOT EXISTS idx_users_nodejs_email ON users_nodejs(email)
    `);

    console.log('✓ Base de données initialisée avec succès');
  } catch (error) {
    console.error('Erreur lors de l\'initialisation de la base de données:', error);
    throw error;
  } finally {
    if (client) {
      client.release();
    }
  }
};

export default pool;
