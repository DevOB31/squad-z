import { useCharacters } from "./hooks/useCharacters";
import { CharacterCard } from "./components/CharacterCard";

function App() {
  const { characters, loading, error } = useCharacters();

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
    </>
  );
}

export default App;
