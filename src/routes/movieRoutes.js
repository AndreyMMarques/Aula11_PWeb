import controllerGetFilmes from "../controllers/movieController.js";

const getFilmeRoutes = (app) => {
    app.get("/filmes", controllerGetFilmes);
}

export default getFilmeRoutes;