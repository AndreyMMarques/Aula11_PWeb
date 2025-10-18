import conectarAoBanco from '../../src/config/dbconfig.js';

let connection;

const getSeries = async () => {
  if (!connection) {
    connection = await conectarAoBanco(process.env.STRING_BANCO);
  }
  const db = connection.db("instavale");
  const colecao = db.collection("series");  // aqui faltava o `.collection()`
  return colecao.find().toArray();
};

export default getSeries;
