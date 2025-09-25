import { useState } from "react";
import type { TodoItem } from "../components/TodoItem";

function Home() {
  const [Tarefa, setTarefa] = useState<TodoItem[]>([])
  const [text, setText] = useState ("")

    const adicionarTarefa = () => {
      let id: number = 1
      if (!text.trim()) return ;
        const novaTarefa: TodoItem = {
          id: id,
          text: text,
          isDone: false,
          isFavorite: false     
        };
      setTarefa([...Tarefa, novaTarefa])
      id++;
    

    
    }

    const concluirTarefa = (id:number) => {
      setTarefa(
        Tarefa.map(
              (item) => item.id === id? {
                ...item, feita: !item.isDone
              } :item
        )
      );
    };

    const removerTarefa = (id:number) => {
      setTarefa(Tarefa.filter((item)=> item.id !== id));
};

    return (
      <div className='App-container'>
        <h2>Lista de Tarifas</h2>
  
        <div className='text-input'>
          <input type='text' value={Text} onChange={(e) => setText(e.target.value) } placeholder='novaTarefa..'/>
          <button onClick={adicionarTarefa}>Adicionar</button>
        </div>
  
  
        <ul className='lista'>
          {Tarefa.map((item) => (
            <li key={item.id}>
              <input
                type='checkbox'
                checked={item.isDone}
                onChange={() => concluirTarefa(item.id)}
              />
              <div className="conteudo-tarefa">
                <span className={item.isDone ? "feito" : ""}>{item.text}</span>
              </div>
              <button onClick={() => removerTarefa(item.id)}>Remover</button>
            </li>
          ))}
        </ul>
  
      </div>
    )
}

export default Home;