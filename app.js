import express from 'express';
import categoriasRoutes from './routes/categoriasRoutes.js'
import ProdutosRoutes from './routes/ProdutosRoutes.js'


const app = express();
app.use(express.json());

// http://localhost:3000/categorias
app.use("/categorias",categoriasRoutes);

// http://localhost:3000/produtos
app.use("/produtos",ProdutosRoutes);

export default app;
