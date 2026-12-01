import "./index.css";
import TodoForm from "./components/todoForm";

function App() {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-green-800 text-3xl font-medium">Todo Manager</h1>
      <TodoForm />
    </div>
  );
}

export default App;
