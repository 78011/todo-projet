import { useState, useEffect } from 'react'
import TodoItem from './TodoItem';
import { Construction } from 'lucide-react';

type Priority = "Urgente" | "Moyenne" | "Base";
type Todo = {
  id: number;
  text: string;
  priority: Priority;
}

function App() {
const [input , setInput] = useState("");
const [priority, setPriority] = useState<Priority>("Moyenne");

// Récupérer les tâches sauvegardées depuis le localStorage
const savedTodos = localStorage.getItem("todos");
// Initialiser l'état des tâches avec les données sauvegardées ou un tableau vide
const initialTodos= savedTodos ? JSON.parse(savedTodos) : [];
const [todos, setTodos] = useState<Todo[]>(initialTodos);// Tableau de tâches vide au départ il sera rempli au fur et à mesure que l'utilisateur ajoute des tâches
const [filter, setFilter] = useState<Priority | "Toutes">("Toutes");
// Sauvegarder les tâches dans le localStorage à chaque fois que le tableau de tâches change
useEffect(() => {
  // Convertir le tableau de tâches en chaîne JSON et le sauvegarder dans le localStorage
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);



function addTodo() {
  if (input.trim() === "") return;

  const newTodo: Todo = {
    id: Date.now(),
    text: input,
    priority: priority,
  };

  // Ajouter la nouvelle tâche au début du tableau 
  const newTodos = [newTodo, ...todos];
  // Mettre à jour l'état avec le nouveau tableau de tâches
  setTodos(newTodos);
  // Réinitialiser l'input et la priorité
  setInput("");
  setPriority("Moyenne");
}

// Variable pour stocker les tâches filtrées en fonction de la priorité sélectionnée
let filteredTodos: Todo[] = [];

// Filtrer les tâches en fonction de la priorité sélectionnée
if (filter === "Toutes") {
  filteredTodos = todos;
} else {
  filteredTodos = todos.filter((todo) => todo.priority === filter);
}

const urgentCount = todos.filter((todo) => todo.priority === "Urgente").length;
const mediumCount = todos.filter((todo) => todo.priority === "Moyenne").length;
const lowCount = todos.filter((todo) => todo.priority === "Base").length;
const totalCount = todos.length;

function deleteTodo(id: number) {
  // Filtrer le tableau de tâches pour exclure la tâche avec l'ID spécifié
  const newTodos = todos.filter((todo) => todo.id !== id);
  // Mettre à jour l'état avec le nouveau tableau de tâches
  setTodos(newTodos);
}

const [selectedTodo, setSelectedTodo] = useState<Set<number>>(new Set());

function toggleSelectTodo(id: number) {
  const newSelected = new Set(selectedTodo);
  if (newSelected.has(id)) {
    newSelected.delete(id);
  } else {
    newSelected.add(id);
  }
  setSelectedTodo(newSelected);
}

function finishSelected() {
  // Filtrer le tableau de tâches pour exclure les tâches sélectionnées
  const newTodos = todos.filter((todo) => {
    if (selectedTodo.has(todo.id)) {
      return false; // Exclure la tâche sélectionnée
    }else {
      return true; // Garder la tâche non sélectionnée
    }
  })
  setTodos(newTodos);
  setSelectedTodo(new Set());
}

return (
      <div className="flex justify-center ">
        <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl"> 
          <div className="flex gap-4">
            <input 
            type="text" 
            placeholder="Ajouter une tâche ..." 
            className="input w-full " 
            value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <select 
              className="select w-full "
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
            >
              <option value="Urgente">Urgente</option>
              <option value="Moyenne">Moyenne</option>
              <option value="Base">Base</option>
            </select>
            <button 
            className="btn btn-primary"
            onClick={addTodo}
            >
              Ajouter
            </button>
          </div>
          <div className='space-y-2 flex-1 h-fit'>
            <div className='flex items-center justify-between'>
                          <div className='flex flex-wrap gap-4'>
              <button
                className={`btn btn-soft ${filter === "Toutes" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Toutes")}
                >
                  Toutes ({totalCount})
              </button>
              <button
                className={`btn btn-soft ${filter === "Urgente" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Urgente")}
                >
                  Urgente ({urgentCount})
              </button>
              <button
                className={`btn btn-soft ${filter === "Moyenne" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Moyenne")}
                >
                  Moyenne ({mediumCount})
              </button>
              <button
                className={`btn btn-soft ${filter === "Base" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Base")}
                >
                  Base ({lowCount})
              </button>
            </div>
            <button
            onClick={finishSelected}
              className="btn btn-primary"
              disabled={selectedTodo.size === 0}
              >
                Finir la sélection ({selectedTodo.size})
              </button>
            </div>
            {filteredTodos.length > 0 ? (
              <ul className='divide-y divide-primary/20'>
                {filteredTodos.map((todo) => (
                  <li key= {todo.id}>
                    <TodoItem 
                    todo={todo} 
                    isSelected={selectedTodo.has(todo.id)}
                    onDelete={() => deleteTodo(todo.id)} 
                    onToggleSelect={toggleSelectTodo}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <div
              className='flex justify-center items-center flex-col p-5'
              >
                <div>
                  <Construction strokeWidth={1} className="w-40 h-40 text-primary"/>
                </div>
                <p className='text-sm'> Aucune tâche pour ce filtre</p>
              </div>
            )}
          </div>
        </div >
      </div>
  )
}

export default App
