import React from "react";
import Welcome from "./components/Welcome";
import Student from "./components/Student";
import Counter from "./components/Counter";
import ToggleMessage from "./components/ToggleMessage";
import Timer from "./components/Timer";

function App() {
  return (
    <div>
      <Welcome />

      <Student name="Divya" course="React" />
      <Student name="Aman" course="Java" />

      <Counter />

      <ToggleMessage />

      <Timer />
    </div>
  );
}

export default App;
