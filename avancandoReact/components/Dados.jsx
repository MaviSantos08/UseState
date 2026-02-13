import { useState } from "react";

function Dados() {
  // Exercício 1 - Contador
  const [contador, setContador] = useState(0);

  // Exercício 2 - Nome
  const [nome, setNome] = useState("Maria");

  // Desafio Extra
  const [numero, setNumero] = useState(10);

  function aumentarContador() {
    setContador(contador + 1);
  }

  function mudarNome() {
    setNome("João");
  }

  function aumentar5() {
    setNumero(numero + 5);
  }

  function diminuir5() {
    if (numero - 5 >= 0) {
      setNumero(numero - 5);
    }
  }

  return (
    <div>
      <h1>Atividade useState</h1>

      {/* Exercício 1 */}
      <h2>Exercício 1 - Contador</h2>
      <p>Valor: {contador}</p>
      <button onClick={aumentarContador}>+1</button>

      <hr />

      {/* Exercício 2 */}
      <h2>Exercício 2 - Nome</h2>
      <p>Nome: {nome}</p>
      <button onClick={mudarNome}>Mudar para João</button>

      <hr />

      {/* Desafio Extra */}
      <h2>Desafio Extra</h2>
      <p>Número: {numero}</p>

      <button onClick={aumentar5}>+5</button>
      <button onClick={diminuir5}>-5</button>
    </div>
  );
}

export default Dados;
