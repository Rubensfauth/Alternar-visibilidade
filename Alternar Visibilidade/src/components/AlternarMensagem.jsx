import { useState } from "react";
import "./AlternarMensagem.css";

function AlternarMensagem() {
  // Estado booleano para controlar visibilidade - começa como true (visível)
  const [mensagemVisivel, setMensagemVisivel] = useState(true);

  // Função para alternar entre true/false
  const alternarVisibilidade = () => {
    setMensagemVisivel(!mensagemVisivel);
  };

  return (
    <div id="alternar-container">
      <div className="alternar-card">
        <h1 className="titulo-alternar">Alternar Visibilidade</h1>

        {/* Renderização condicional - só mostra se mensagemVisivel for true */}
        {mensagemVisivel && (
          <p id="mensagem-paragrafo" className="mensagem-texto">
            Esta mensagem está visível! 🎉
          </p>
        )}

        <button
          id="btn-alternar"
          className="btn btn-alternar"
          onClick={alternarVisibilidade}
        >
          {/* Texto do botão muda baseado no estado */}
          {mensagemVisivel ? "Ocultar" : "Mostrar"}
        </button>

        {/* Indicador visual do estado atual */}
        <div className="estado-info">
          Status:{" "}
          <span className="estado-valor">
            {mensagemVisivel ? "Visível" : "Oculto"}
          </span>
        </div>
      </div>
    </div>
  );
}

export default AlternarMensagem;
