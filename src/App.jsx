import { useState } from "react";
import WelcomeTask from "./components/WelcomeTask.jsx";
import ControlledInputTask from "./components/ControlledInputTask.jsx";
import RegisterTask from "./components/RegisterTask.jsx";
import CounterButton from "./components/CounterButton.jsx";
import UserCardTask from "./components/UserCardTask.jsx";
import TodoListTask from "./components/TodoListTask.jsx";

export default function App() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount((count) => count + 1);
  }

  return (
    <div>
      <h1>SW302 Lab 9</h1>
      <h2>Task 1</h2>
      <WelcomeTask />
      <h2>Task 2</h2>
      <ControlledInputTask />
      <h2>Task 3</h2>
      <RegisterTask />
      <h2>Task 4</h2>
      <p>Count: {count}</p>
      <CounterButton increase={increase} />
      <h2>Task 5</h2>
      <UserCardTask />
      <h2>Task 6</h2>
      <TodoListTask />
    </div>
  );
}
