import conectarAoBanco from '../../src/config/dbconfig.js';
const connection = await conectarAoBanco(process.env.STRING_BANCO); 

const getFilmes = async () => {
  const db = connection.db("instavale");
  const colecao = connection.db("filmes");

  return colecao.find().toArray(); 
}

export default getFilmes;