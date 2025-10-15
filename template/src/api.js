import axios from "axios";

const BASE_URL = "http:localhost:3000"

export function criarUsuario(nome, cpf) {
  if (!nome || cpf) {
    return "Nome e cpf são obrigatórios!"
  };

  return axios.post(BASE_URL + "/produtos", {nome, cpf})
  .then((response) => {
    return response.data
  })
  .catch((error) => {return error.message})
}

export function listarUsarios() {
  return axios.get(BASE_URL + "/produtos")
  .then((response) => {
    return response.data
  })
  .catch((error) => {return error.message})
}
