const pool = require('../config/database');

const getAllUsers = async () => {
  const [rows] = await pool.query(
    `
      SELECT
        id,
        name,
        email,
        created_at
      FROM users
      ORDER BY id DESC
    `
  );

  return rows;
};

const findById = async (id) => {
  const [rows] = await pool.query(
    `
      SELECT
        id,
        name,
        email,
        created_at
      FROM users
      WHERE id = ?
      LIMIT 1
    `,
    [id]
  );

  return rows[0];
};

const findByEmail = async (email) => {
  const [rows] = await pool.query(
    `
      SELECT
        id,
        name,
        email,
        created_at
      FROM users
      WHERE email = ?
      LIMIT 1
    `,
    [email]
  );

  return rows[0];
};

const createUser = async (name, email) => {
  const [result] = await pool.query(
    `
      INSERT INTO users (name, email)
      VALUES (?, ?)
    `,
    [name, email]
  );

  return result.insertId;
};

const updateUser = async (id, name, email) => {
  const [result] = await pool.query(
    `
      UPDATE users
      SET name = ?, email = ?
      WHERE id = ?
    `,
    [name, email, id]
  );

  return result.affectedRows;
};

const deleteUser = async (id) => {
  const [result] = await pool.query(
    `
      DELETE FROM users
      WHERE id = ?
    `,
    [id]
  );

  return result.affectedRows;
};

module.exports = {
  getAllUsers,
  findById,
  findByEmail,
  createUser,
  updateUser,
  deleteUser,
};
