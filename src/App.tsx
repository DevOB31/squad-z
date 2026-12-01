import { CharactersPage } from "./pages/CharactersPage";
import styles from "./App.module.css";
import "./index.css";

function App() {
  return (
    <main className={styles.container}>
      <header>
        <h1 className={styles.header}>Squad Z</h1>
      </header>
      <CharactersPage />
    </main>
  );
}

export default App;
