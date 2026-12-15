# React Study Notes: Two-Way Data Binding & Controlled Components

## 1. Definition: What is Two-Way Data Binding?
**Two-way data binding** is a programming pattern where your **UI (the screen/input box)** and your **Component State (the data in JavaScript)** stay automatically in sync with each other in both directions:
1. **State → UI:** When the state changes in code, the input box on the screen updates automatically.
2. **UI → State:** When a user types into the input box on the screen, the state in code updates automatically.

---

## 2. Explanation in Simple Words
Think of a controlled `<input>` in React like a **mirror with a live microphone**:
* **You don't let the `<input>` box store its own text.** Instead, you lock its text to a React state variable using `value={title}`. Whatever is inside `title` is what shows on screen.
* **Every time you press a key**, the `<input>` shouts the new text to React through `onChange={changeTitle}`.
* **React catches that text**, saves it into `title` using `setTitle(e.target.value)`, and immediately redraws the `<input>` with the updated word.
* **When you click Submit**, you clear the state with `setTitle('')`, and because the `<input>` always mirrors `title`, the text box automatically wipes itself clean!

### Quick Interview Tip: One-Way Flow vs. Two-Way Binding
* **Under the hood**, React actually uses **one-way data flow** (data flows down via `value`, and events go up via `onChange`).
* **In practice**, wiring `value` and `onChange` together on an input creates a **two-way data binding loop**—making React behave just like `v-model` in Vue or `[(ngModel)]` in Angular.

---

## 3. Complete React Code (`App.jsx`)

```jsx
import React, { useState } from 'react';

const App = () => {
  // 1. State holds the single source of truth for the input
  const [title, setTitle] = useState('');

  // 2. Runs when the form is submitted (button click or Enter key)
  function submitHandler(e) {
    e.preventDefault(); // Stops the browser from reloading the page
    console.log('Form submitted by: ', title);
    setTitle(''); // Clears the state, which automatically clears the input box
  }

  // 3. Runs on every single keystroke inside the input
  const changeTitle = (e) => {
    setTitle(e.target.value);
  };

  return (
    <div>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          value={title}
          onChange={changeTitle}
          placeholder="Enter Your name..."
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default App;
```

---

## 4. `value` vs. `defaultValue`

| Feature | `value={title}` (Controlled) | `defaultValue={title}` (Uncontrolled) |
| :--- | :--- | :--- |
| **Who controls the input text?** | React `useState` | The browser DOM |
| **Can you clear/reset via `setTitle('')`?** | **Yes** | **No** (text stays stuck on screen) |
| **Best used with `onChange` + `useState`?** | **Yes (Standard in React)** | No (typically paired with `useRef`) |

---

## 5. Step-by-Step Timeline (Sequence Diagram)
This diagram shows the exact chronological order of events between the **User**, the **DOM `<input>`**, and **React State**:

```mermaid
sequenceDiagram
    actor User
    participant DOM as DOM <input>
    participant React as React Component (State)

    %% Initial Render
    Note over React,DOM: 1. Initial Render
    React->>DOM: Renders input with value="" (title = '')

    %% Typing Loop
    Note over User,React: 2. Two-Way Typing Loop
    User->>DOM: Types "A" into input box
    DOM->>React: Fires onChange → calls changeTitle(e)
    React->>React: setTitle("A") updates state
    React->>DOM: Re-renders input with value="A"

    %% Submission & Reset
    Note over User,React: 3. Form Submission & Reset
    User->>DOM: Clicks Submit (or presses Enter)
    DOM->>React: Fires onSubmit → calls submitHandler(e)
    React->>DOM: e.preventDefault() blocks page reload
    React->>React: console.log('Form submitted by: ', "A")
    React->>React: setTitle("") resets state
    React->>DOM: Re-renders input with value="" (clears box)
```

---

## 6. Decision & Loop Overview (Flowchart)

```mermaid
flowchart TD
    A(["Initial Render: title = ''"]) --> B["Input renders with value={title}"]
    B --> C{"User Action"}

    %% Typing Loop
    C -- "Types in Input" --> D["onChange fires changeTitle(e)"]
    D --> E["setTitle(e.target.value) updates state"]
    E --> F["React re-renders component"]
    F --> B

    %% Submit Loop
    C -- "Clicks Submit / Presses Enter" --> G["onSubmit fires submitHandler(e)"]
    G --> H["e.preventDefault() stops page reload"]
    H --> I["console.log('Form submitted by: ', title)"]
    I --> J["setTitle('') resets state to empty string"]
    J --> F
```

---

## 7. Key Takeaways & Common Mistakes
* **Strict Order on Keystrokes:** The DOM `<input>` does not permanently change on its own—it notifies React via `onChange`, React updates `title`, and React pushes the new `value` back down to the DOM.
* **Use `onSubmit` on `<form>`, not `onClick`:** Placing `onClick` on `<form>` fires whenever you click inside the input box and misses submissions triggered by pressing the **Enter** key.
* **Always call `e.preventDefault()`:** Prevents the browser from refreshing the page and wiping out your React state.
