import "dotenv/config";
import express from 'express';
import getFilmeRoutes from "./src/routes/movieRoutes.js";
import getSeriesRoutes from "./src/routes/seriesRoutes.js";

const app = express();
app.use(express.json());

getFilmeRoutes(app);
getSeriesRoutes(app);

app.listen(3000, () => {
  console.log("Servidor escutando na porta 3000...");
});
