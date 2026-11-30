import { useEffect, useState } from "react";
import type { Character } from "../types/character";
import { getCharacters } from "../api/dragonBall";

// 1. Exporto una función llamada useCharacters (sin parámetros por ahora)
export const useCharacters = (page: number) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [totalPages, settotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const cargarPersonajes = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getCharacters(page, 5);
        setCharacters(data.items);
        settotalPages(data.meta.totalPages);
      } catch (err) {
        if (err instanceof Error) {
          console.error("Error al cargar personajes:", err.message);
          setError(err.message);
        } else {
          setError("Ocurrio un error.");
        }
      } finally {
        setLoading(false);
      }
    };
    cargarPersonajes();
  }, [page]);

  // 4. Devuelvo lo que App necesita para pintar

  return { characters, error, loading, totalPages }; // Se devuelve un objeto para manejar los estados de error y carga.
};
