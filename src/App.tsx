import { useCharacters } from "./hooks/useCharacters";
import { CharacterCard } from "./components/CharacterCard";
import { useState } from "react";

function App() {
  const [currentPage, setCurrentPage] = useState(1);

  const { characters, loading, error, totalPages } = useCharacters(currentPage);

  return (
    <>
      <h1>Squad Z</h1>
      <p>Lista de personajes</p>
      {loading && <p>Cargando...</p>}
      {error && <p>{error}</p>}
      <ul>
        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            name={character.name}
            description={character.description}
            image={character.image}
          />
        ))}
      </ul>
      <button
        onClick={() => {
          setCurrentPage(currentPage - 1);
        }}
        disabled={currentPage === 1}
      >
        Anterior
      </button>
      <p>
        Pagina {currentPage} de {totalPages}
      </p>
      <button
        onClick={() => {
          setCurrentPage(currentPage + 1);
        }}
        disabled={currentPage === totalPages}
      >
        Siguiente
      </button>
    </>
  );
}

export default App;
