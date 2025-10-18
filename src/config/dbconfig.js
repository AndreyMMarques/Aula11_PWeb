import { MongoClient } from "mongodb";

let connection;

const conectarAoBanco = async (stringConexao) => {
  if (!connection) {
    const client = new MongoClient(stringConexao);
    await client.connect();
    connection = client;
    console.log("Banco de dados conectado");
  }
  return connection;
};

export default conectarAoBanco;
