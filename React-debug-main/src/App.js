import './App.css';
import Counter from './components/Counter';
import Child from './components/Child';
import TodoList from './components/TodoList';

function App() {
  const todos = [
    { id: 1, title: 'Install React DevTools' },
    { id: 2, title: 'Inspect component state' },
    { id: 3, title: 'Fix props issues' },
  ];

  return (
    <div className="App">
      <div className="spaced" style={{ marginBottom: 16 }}>
        <h1>React Debugging Sample</h1>
        <span className="pill">v0.1</span>
      </div>
      <div className="grid">
        <section className="card">
          <h2>Counter</h2>
          <Counter initialCount={0} />
        </section>
        <section className="card">
          <h2>Child Props</h2>
          <Child message="Hello from parent" />
        </section>
        <section className="card">
          <h2>Todo List</h2>
          <TodoList items={todos} />
        </section>
      </div>
    </div>
  );
}

export default App;
