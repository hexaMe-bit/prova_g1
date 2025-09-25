import { createContext } from "react";
import type { TodoItem } from "../components/TodoItem";

interface FavoritosContext {
  favoritos: TodoItem[];
  adicionarTarefa: (item: TodoItem) => void;
  removerTarefa: (id: number) => void;
}
const defaultFavoritosContext: FavoritosContext = {
  favoritos: [],
  adicionarTarefa: () => {
      throw new Error("Provider não definido")
  },
  removerTarefa: () => {
      throw new Error("Provider não definido")
  }
};

export const FavoritosContext = createContext<FavoritosContext>(
  defaultFavoritosContext
);