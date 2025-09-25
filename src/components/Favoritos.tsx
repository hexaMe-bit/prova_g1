import { useState } from "react";
import { FavoritosContext } from "../context/context";
import type { TodoItem } from "./TodoItem";

export function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useState<TodoItem[]>([]);

  const adicionarTarefa = (item: TodoItem) => {
    setFavoritos((i) =>
      i.filter((fav) => fav.id === item.id) ? i : [...i, item]
    );
  };

  const removerTarefa = (id: number) => {
    setFavoritos((i) => i.filter((item) => item.id !== id));
  };

  return (
    <FavoritosContext.Provider
      value={{ favoritos, adicionarTarefa, removerTarefa }}
    >
      {children}
    </FavoritosContext.Provider>
  );
}

export default FavoritosProvider;
