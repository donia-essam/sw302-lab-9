import { useState } from "react";

export default function ControlledInputTask() {
  const [username, setUsername] = useState("");

  return (
    <div>
      <input
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="Username"
      />
      <p>Current value: {username}</p>
    </div>
  );
}
