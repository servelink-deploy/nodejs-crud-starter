import pool from '../config/database';
import { User, CreateUserDto, UpdateUserDto, PaginatedResponse } from '../types/user';

export class UserService {
  async createUser(userData: CreateUserDto): Promise<User> {
    const { name, email, phone } = userData;
    const result = await pool.query(
      `INSERT INTO users_nodejs (name, email, phone)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, phone, created_at, updated_at`,
      [name, email, phone || null]
    );
    return result.rows[0];
  }

  async getAllUsers(page: number = 1, limit: number = 20): Promise<PaginatedResponse<User>> {
    const offset = (page - 1) * limit;
    
    const [usersResult, countResult] = await Promise.all([
      pool.query(
        `SELECT id, name, email, phone, created_at, updated_at
         FROM users_nodejs
         ORDER BY id DESC
         LIMIT $1 OFFSET $2`,
        [limit, offset]
      ),
      pool.query('SELECT COUNT(*) as total FROM users_nodejs')
    ]);

    const total = parseInt(countResult.rows[0].total);
    const totalPages = Math.ceil(total / limit);

    return {
      data: usersResult.rows,
      total,
      page,
      limit,
      totalPages
    };
  }

  async getUserById(id: number): Promise<User | null> {
    const result = await pool.query(
      `SELECT id, name, email, phone, created_at, updated_at
       FROM users_nodejs
       WHERE id = $1`,
      [id]
    );
    return result.rows[0] || null;
  }

  async searchUsers(query: string): Promise<User[]> {
    const result = await pool.query(
      `SELECT id, name, email, phone, created_at, updated_at
       FROM users_nodejs
       WHERE name ILIKE $1 OR email ILIKE $1
       ORDER BY id DESC
       LIMIT 50`,
      [`%${query}%`]
    );
    return result.rows;
  }

  async updateUser(id: number, userData: UpdateUserDto): Promise<User | null> {
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (userData.name !== undefined) {
      fields.push(`name = $${paramCount++}`);
      values.push(userData.name);
    }
    if (userData.email !== undefined) {
      fields.push(`email = $${paramCount++}`);
      values.push(userData.email);
    }
    if (userData.phone !== undefined) {
      fields.push(`phone = $${paramCount++}`);
      values.push(userData.phone);
    }

    if (fields.length === 0) {
      return this.getUserById(id);
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);

    const result = await pool.query(
      `UPDATE users_nodejs
       SET ${fields.join(', ')}
       WHERE id = $${paramCount}
       RETURNING id, name, email, phone, created_at, updated_at`,
      values
    );

    return result.rows[0] || null;
  }

  async deleteUser(id: number): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM users_nodejs WHERE id = $1 RETURNING id',
      [id]
    );
    return result.rowCount !== null && result.rowCount > 0;
  }

  async emailExists(email: string, excludeId?: number): Promise<boolean> {
    const query = excludeId
      ? 'SELECT id FROM users_nodejs WHERE email = $1 AND id != $2'
      : 'SELECT id FROM users_nodejs WHERE email = $1';
    
    const params = excludeId ? [email, excludeId] : [email];
    const result = await pool.query(query, params);
    
    return result.rows.length > 0;
  }
}
