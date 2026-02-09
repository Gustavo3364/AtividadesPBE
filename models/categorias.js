import pool from "../database/connection.js";

async function getAllCategoria() {
  const [rows] = await pool.query('SELECT * FROM categorias');
  return rows;
}

async function createCategoria(Categoria) {
  const {
    nome,
    descricao
   
  } = Categoria;

  const [result] = await pool.query(`INSERT INTO categorias (
    nome, descricao
    ) VALUES (?, ?)`,
    [
      nome,
      descricao
      
    ]
  )

  return result.insertId;
}

async function updateCategoria(id, Categoria) {
  const {
    nome,
    descricao
    
  } = Categoria;

  const [result] = await pool.query(`UPDATE categorias SET
    nome = ?,
    descricao = ?
    WHERE id = ?
    `, [
    nome,
    descricao,
    id
  ])

  return result.affectedRows;
}

async function deleteCategoria(id) {
  const [result] = await pool.query(`DELETE FROM categorias WHERE id = ?`, [id])
 
  return result.affectedRows;
}

export default { getAllCategoria, createCategoria, updateCategoria, deleteCategoria }
