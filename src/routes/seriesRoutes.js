import controllerGetSeries from "../controllers/seriesController.js";

const getSeriesRoutes = (app) => {
  app.get("/series", controllerGetSeries);
};

export default getSeriesRoutes;
