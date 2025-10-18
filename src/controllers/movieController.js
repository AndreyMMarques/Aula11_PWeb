import getFilmes from "../models/movieModel.js";

const controllergetFilmes = async (req, res) => {
    const posts = await getFilmes();
    res.status(200).json(posts);
}

export default controllergetFilmes; 