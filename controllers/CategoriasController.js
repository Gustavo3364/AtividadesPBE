import Categorias from '../models/categorias.js'

async function index(req, res) {
  try {
    const categorias = await Categorias.getAllCategoria();
    res.json(categorias);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Erro ao buscar categorias" });
  }
}

async function store(req, res) {
  try {
    const categorias = req.body;

    await Categorias.createCategoria(categorias);
    res.status(201).json({ message: "Categoria cadastrada com sucesso!" });
  } catch (error) {
    res.status(500).json({ error: "Erro ao criar Categoria" });
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    const categorias = req.body;

    await Categorias.updateCategoria(id, categorias);
    res.status(201).json({ message: "Categoria atualizada com sucesso!" })
  } catch (error) {
    res.json({ error: "Erro ao atualizar Categoria!" })
  }
}

async function destroy(req, res) {
  try {
    const { id } = req.params;

    await Categorias.deleteCategoria(id);
    res.status(200).json({ message: "Categoria removida com sucesso! " })
  } catch (error) {
    res.json({ message: "Erro ao remover Categoria!" })
  }
}

export default { index, store, update, destroy }
