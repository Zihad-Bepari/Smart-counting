import { useState } from "react";

function Counter({ id, onDelete }) {
  const [count, setCount] = useState(0);

  return (
    <div className="border-2 border-gray-300 rounded-lg p-6 m-4 w-64 mx-auto shadow-lg bg-white">
      <h2 className="text-xl font-semibold mb-2">Counter {id}</h2>
      <h3 className="text-2xl mb-4">{count}</h3>
      <div className="flex justify-center gap-2 mb-4">
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 active:bg-green-700"
        >
          +
        </button>
        <button
          onClick={() => setCount(prev => (prev > 0 ? prev - 1 : 0))}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 active:bg-red-700"
        >
          -
        </button>
        <button
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 active:bg-yellow-700"
        >
          Reset
        </button>
      </div>
      <button
        onClick={() => onDelete(id)}
        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 active:bg-gray-700"
      >
        Delete
      </button>
    </div>
  );
}

function App() {
  const [counters, setCounters] = useState([]);

  const createCounter = () => {
    const newId = counters.length > 0 ? counters[counters.length - 1].id + 1 : 1;
    setCounters([...counters, { id: newId }]);
  };

  const deleteCounter = (id) => {
    setCounters(counters.filter((counter) => counter.id !== id));
  };

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold mb-6">Counters App</h1>
      <button
        onClick={createCounter}
        className="px-6 py-3 bg-blue-500 text-white rounded-lg mb-6 hover:bg-blue-600 active:bg-blue-700"
      >
        Create Counter
      </button>
      <div className="flex flex-wrap justify-center">
        {counters.map((counter) => (
          <Counter key={counter.id} id={counter.id} onDelete={deleteCounter} />
        ))}
      </div>
    </div>
  );
}

export default App;
