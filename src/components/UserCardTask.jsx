import { useState } from "react";

export default function UserCardTask() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Name"
      />
      <input
        type="number"
        value={age}
        onChange={(event) => setAge(event.target.value)}
        placeholder="Age"
      />
      <button onClick={() => setShow(!show)}>Toggle Info</button>
      {show && <p>{name} is {age} years old.</p>}
    </div>
  );
}
