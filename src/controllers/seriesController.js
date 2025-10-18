import getSeries from "../models/seriesModel.js";

const controllergetSeries = async (req, res) => {
    const posts = await getSeries();
    res.status(200).json(posts);
}

export default controllergetSeries; 