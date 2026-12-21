import { useState } from "preact/hooks";
import { computed, signal } from "@preact/signals";

// Step 1: signal
//
// A signal is a box holding a value. Read and write it with `.value`.

// --- useState version: the whole component function re-runs on every click.
const CounterState = () => {
  const [count, setCount] = useState(0);
  console.log("CounterState rendered");
  return <button onClick={() => setCount(count + 1)}>useState: {count}</button>;
};

// --- signal version.
// The signal lives outside the component, so it is shared by anyone who imports it.
const count = signal(0);

const CounterSignal = () => {
  // Logs once. Clicking changes the text, but this function does not run again.
  console.log("CounterSignal rendered");
  return <button onClick={() => count.value++}>signal: {count}</button>;
};

// --- plain JS version: a normal variable, and we update the DOM by hand.
// Preact knows nothing about this edit, and every place that shows the value
// would need its own update line.
let jsCount = 0;

const CounterJS = () => {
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
};

// Step 2: computed
//
// A computed is a read-only signal whose value is derived from other signals.
// Reading `n.value` inside it subscribes it to `n`, so there is no dependency array.

// --- useState version: `doubled` is recalculated on every render.
const DoubledState = () => {
  const [n, setN] = useState(1);
  const doubled = n * 2;
  console.log("DoubledState rendered");
  return (
    <button onClick={() => setN(n + 1)}>
      useState: {n} x 2 = {doubled}
    </button>
  );
};

// --- computed version.
const n = signal(1);
const doubled = computed(() => {
  // Runs only when `n` changed AND someone reads `doubled`, never once per read.
  console.log("doubled computed");
  return n.value * 2;
});

const DoubledSignal = () => {
  console.log("DoubledSignal rendered");
  return (
    <button onClick={() => n.value++}>
      signal: {n} x 2 = {doubled}
    </button>
  );
};

export const Home = () => {
  return (
    <div>
      <div>
        <CounterState />
        <CounterSignal />
        <CounterJS />
      </div>
      <div>
        <DoubledState />
        <DoubledSignal />
      </div>
    </div>
  );
};
