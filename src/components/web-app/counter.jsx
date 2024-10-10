import { Button } from "@nextui-org/react";
import { useState } from "react";
import { AiOutlineDown, AiOutlineUp } from "react-icons/ai";

const Counter = () => {
  const [count, setCount] = useState(0);
  const incrementCounter = () => {
    setCount(count + 1);
  }
  const decrementCounter = () => {
    setCount(count - 1);
  }

  return (
    <div>
      <div className="flex items-center space-x-4">
        <Button isIconOnly color="danger" className="w-7 h-7 rounded-full flex items-center justify-center" onClick={decrementCounter}>
          <AiOutlineDown size={10} />
        </Button>
        <span className="counter">{count}</span>
        <Button isIconOnly color="primary" className="w-7 h-7 rounded-full flex items-center justify-center"  onClick={incrementCounter}>
          <AiOutlineUp size={10} />
        </Button>
      </div>
    </div>
  )
}

export default Counter;