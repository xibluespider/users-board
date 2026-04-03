import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <h1 className="text-[150px]">Hello World</h1>
      <button
        className="text-[50px]"
        onClick={() => setCount((prev) => prev + 1)}
      >
        Count: {count}
      </button>
    </div>
  );
}

export default App;
