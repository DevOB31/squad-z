import { useCharacters } from "../hooks/useCharacters";
import { CharacterCard } from "../components/CharacterCard";
import { useState } from "react";
import styles from "./CharactersPage.module.css";

export const CharactersPage = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const { characters, loading, error, totalPages } = useCharacters(currentPage);
  return (
    <section>
      <p className={styles.subtitle}>Lista de personajes</p>
      {loading && <p> Cargando...</p>}
      {error && <p>{error}</p>}
      <ul className={styles.grid}>
        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            name={character.name}
            description={character.description}
            image={character.image}
          />
        ))}
      </ul>
      <nav className={styles.pagination}>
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
      </nav>
    </section>
  );
};
