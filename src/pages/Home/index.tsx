import { useEffect, useState } from "preact/hooks";
import { batch, computed, effect, signal, useComputed, useSignal, useSignalEffect, type Signal } from "@preact/signals";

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

// Step 3: effect
//
// An effect is a function that runs once right away, then again whenever a signal
// it read changes. Use it for side effects (logging, fetching, document.title).
// `computed` makes a value; `effect` does something.

// --- useState + useEffect version: the dependency array `[m]` is written by hand.
const EffectState = () => {
  const [m, setM] = useState(1);
  useEffect(() => {
    console.log("useEffect: m is", m);
  }, [m]);
  return <button onClick={() => setM(m + 1)}>useState + useEffect: {m}</button>;
};

// --- effect version: reading `m.value` and `count.value` subscribes the effect
// to both signals, so no array. Changing either one re-runs it.
const m = signal(1);
effect(() => {
  console.log("effect: m is", m.value);
  console.log("count is", count.value);
});

const EffectSignal = () => {
  return <button onClick={() => m.value++}>signal + effect: {m}</button>;
};

// Step 4: signals inside a component
//
// So far every signal was module-level, so it is shared by the whole app. For state
// that belongs to one component instance, use the hook versions. Each instance gets
// its own signal, and `useSignalEffect` stops itself when the component unmounts.
//   signal -> useSignal, computed -> useComputed, effect -> useSignalEffect

// Writes go through a helper because the Oxlint immutability rule flags `.value++`
// on a value returned from a hook. Module-level signals don't hit this.
const increment = (s: Signal<number>) => {
  s.value++;
};

const LocalCounter = ({ label }: { label: string }) => {
  const local = useSignal(0);
  const doubled = useComputed(() => local.value * 2);
  useSignalEffect(() => {
    console.log(label, "local is", local.value);
    console.log("global count is", count.value);
  });
  console.log(label, "rendered");
  return (
    <button onClick={() => increment(local)}>
      {label}: {local} x 2 = {doubled}
    </button>
  );
};

// Step 5: batch
//
// Outside a batch, every write to a signal notifies its subscribers straight away.
// Changing two signals in a row therefore runs an effect twice, and the first run
// sees a half-updated state. `batch` holds the notifications until the function ends.
// (`useState` setters are already batched for you, so there is no `useState` version.)

const first = signal("Ada");
const last = signal("Lovelace");
const fullName = computed(() => `${first.value} ${last.value}`);
effect(() => {
  console.log("fullName:", fullName.value);
});

const toggleFirst = () => {
  first.value = first.value === "Ada" ? "Grace" : "Ada";
};
const toggleLast = () => {
  last.value = last.value === "Lovelace" ? "Hopper" : "Lovelace";
};

const NameUnbatched = () => {
  // Effect runs twice per click: "Grace Lovelace", then "Grace Hopper".
  return (
    <button
      onClick={() => {
        toggleFirst();
        toggleLast();
      }}
    >
      no batch: {fullName}
    </button>
  );
};

const NameBatched = () => {
  // Effect runs once per click, and only ever sees the finished name.
  return (
    <button
      onClick={() =>
        batch(() => {
          toggleFirst();
          toggleLast();
        })
      }
    >
      batch: {fullName}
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
      <div>
        <EffectState />
        <EffectSignal />
      </div>
      <div>
        <LocalCounter label="A" />
        <LocalCounter label="B" />
      </div>
      <div>
        <NameUnbatched />
        <NameBatched />
      </div>
    </div>
  );
};
