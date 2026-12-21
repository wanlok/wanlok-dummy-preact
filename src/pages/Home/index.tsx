import { useState } from "preact/hooks";
import { signal } from "@preact/signals";

// Step 1: signal
//
// A signal is a box holding a value. Read and write it with `.value`.

// --- useState version: the whole component function re-runs on every click.
function CounterState() {
  const [count, setCount] = useState(0);
  console.log("CounterState rendered");
  return <button onClick={() => setCount(count + 1)}>useState: {count}</button>;
}

// --- signal version.
// The signal lives outside the component, so it is shared by anyone who imports it.
const count = signal(0);

function CounterSignal() {
  // Logs once. Clicking changes the text, but this function does not run again.
  console.log("CounterSignal rendered");
  return <button onClick={() => count.value++}>signal: {count}</button>;
}

// --- plain JS version: a normal variable, and we update the DOM by hand.
// Preact knows nothing about this edit, and every place that shows the value
// would need its own update line.
let jsCount = 0;

function CounterJS() {
  console.log("CounterJS rendered");
  return (
    <button
      id="buttonJS"
      onClick={() => {
        jsCount++;
        const button = document.getElementById("buttonJS");
        if (button) button.textContent = `js: ${jsCount}`;
      }}
    >
      js: {jsCount}
    </button>
  );
}

export function Home() {
  return (
    <div>
      <CounterState />
      <CounterSignal />
      <CounterJS />
    </div>
  );
}
