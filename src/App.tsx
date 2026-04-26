import { useState } from "react";
import { Button } from "./shadcn/components/ui/button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center">
      <h1 className="text-[100px]">Hello World</h1>
      <Button onClick={() => setCount((prev) => prev + 1)}>
        Count: {count}
      </Button>
    </div>
  );
}

export default App;
