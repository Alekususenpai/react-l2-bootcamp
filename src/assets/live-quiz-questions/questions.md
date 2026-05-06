You are currently attending the React Certification Bootcamp

# Correct

True

#

False

#

Maybe

#

I don't know

---

The best beverage of all is...

#

Tea

#

Soda

#

Water

# Correct

Coffee

---

I love React!

# Correct

True

#

False

#

Sometimes

#

Only on weekends

---

What can you accomplish with React Developer Tools?

# Correct

Profile rendering performance and edit component state directly

#

View component source code and modify CSS styles in real time

#

Hot-reload components without saving files

---

What is Vite's primary purpose in React development?

#

A JavaScript compiler for modern syntax

#

An AI-powered code completion plugin

# Correct

A build tool with fast dev server and optimized builds

#

A testing framework for React components

---

What key difference exists between traditional functions and arrow functions in JavaScript?

#

Arrow functions are faster to execute than regular functions

#

Arrow functions can only be used inside React components

#

Arrow functions automatically return promises

# Correct

Arrow functions don't have their own `this` binding

---

Given this object:

```javascript
const user = {
  id: 101,
  name: "Alice",
  contact: {
    email: "alice@example.com",
    phone: "555-0123",
  },
};
```

Which destructures the email correctly?

# Correct

`const { contact: { email } } = user;`

#

`const { email } = user.contact;`

#

`const { contact.email } = user;`

#

`const email = user.contact;`

---

In JSX, what is the proper way to display an image whose source comes from a `user` object with an `avatar` property?

# Correct

`<img src={user.avatar} />`

#

`<img source={user.avatar} />`

#

`<img href={user.avatar} />`

#

`<image src={user.avatar} />`

---

What is the correct way to render two sibling `<div>` elements?

#

```jsx
<div>First</div>
<div>Second</div>
```

#

```jsx
<div>First Second</div>
```

# Correct

```jsx
<>
  <div>First</div>
  <div>Second</div>
</>
```

#

```jsx
return [<div>First</div>, <div>Second</div>];
```

---

When rendering a list of items in JSX using `map()`, which required attribute must be added to each item?

#

`id`

#

`index`

#

`value`

# Correct

`key`

---

Which of the following expressions is the most concise way to render "Hello" when `isActive` is `true`, otherwise render nothing?

# Correct

`{isActive && "Hello"}`

#

`{isActive ? "Hello" : null}`

#

`{isActive === true ? "Hello" : ""}`

#

`{if (isActive) return "Hello"}`

---

What is the name of the feature used to pass data to a component?

#

Attributes

#

Parameters

# Correct

Props

#

Arguments

---

What is the `children` prop?

#

A special prop that contains the component's internal state

#

A prop that automatically tracks child component renders

#

A prop that manages parent-child component relationships

# Correct

A special prop that represents the content between opening and closing component tags

---

How should you pass a `username` prop to a `UserProfile` component if the value is stored in a variable called `currentUser`?

# Correct

`<UserProfile username={currentUser} />`

#

`<UserProfile username=currentUser />`

#

`<UserProfile username="currentUser" />`

#

`<UserProfile username=(currentUser) />`

---

How is React different from PHP, ASP, or JSP?

#

React runs only on the server while others run on the client

#

React is a programming language while others are frameworks

# Correct

React runs primarily on the client while others run primarily on the server

#

React can only build mobile apps while others build web apps

---

What is the primary purpose of React according to its official documentation?

#

To replace HTML and CSS in web development

#

To provide server-side rendering for all web applications

#

To manage databases and backend services

# Correct

To build user interfaces using a component-based architecture

---

What is the purpose of `createRoot` in this code?

```jsx
import { createRoot } from "react-dom/client";
const root = createRoot(document.getElementById("root"));
```

# Correct

To create a React root for rendering components into a DOM element

#

To create a new React component

#

To initialize the React development server

#

To create a new HTML element in the DOM

---

What is the correct syntax to call the `handleClick` function when clicking a button?

#

`<button onClick="handleClick">Click me</button>`

#

`<button onClick={handleClick()}>Click me</button>`

# Correct

`<button onClick={handleClick}>Click me</button>`

#

`<button onPress={handleClick}>Click me</button>`

---

What makes an input "controlled"?

#

The input validates its own value automatically

#

The input prevents users from typing invalid characters

# Correct

The input's value is controlled by React state

#

The input has built-in form validation

---

What does `e.target` refer to in an event handler?

#

The React component that contains the event handler

#

The parent element of the element that triggered the event

#

The entire form containing the input element

# Correct

The DOM element that triggered the event

---

Using the following code, you're building a form that should handle submissions via JavaScript only:

```jsx
function ContactForm() {
  const handleSubmit = (e) => {
    console.log("Form submitted");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" type="email" />
      <button type="submit">Submit</button>
    </form>
  );
}
```

What's missing to prevent the default browser form submission?

# Correct

`e.preventDefault()`

#

`e.stopPropagation()`

#

`return false`

#

`e.stopImmediatePropagation()`

---

Which Hook is used to manage component state?

#

`useEffect`

#

`useContext`

# Correct

`useState`

#

`useReducer`

---

Given the following state, what is the correct syntax to update it to `{name: "Joe"}`?

```jsx
const [user, setUser] = useState({ name: "John" });
```

# Correct

`setUser({name: "Joe"})`

#

`setUser(user.name = "Joe")`

#

`user.name = "Joe"`

#

`setUser(prev => prev.name = "Joe")`

---

Which method should you use to _immutably_ add items to the end of an array in state?

#

`array.push(newItem)`

#

`array.concat = newItem`

#

`array[array.length] = newItem`

# Correct

`[...array, newItem]`

---

What does the following code do if the current URL path ends with `/expenses`?

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/expenses" element={<ExpenseList />} />
    <Route path="/income" element={<IncomeList />} />
  </Routes>
</BrowserRouter>
```

# Correct

It renders only the `ExpenseList` component

#

It renders both `ExpenseList` and `IncomeList` components

#

It redirects to the home page

#

It throws a routing error

---

When creating hyperlinks in a React Router application, which component should you use to ensure proper client-side navigation?

#

`<a href="/path">Link</a>`

#

`<NavLink href="/path">Link</NavLink>`

# Correct

`<Link to="/path">Link</Link>`

#

`<Redirect to="/path" />`

---

Why should you avoid directly mutating props or state in components?

#

It makes components slower to render

#

It causes memory leaks in the browser

#

It prevents components from being exported properly

# Correct

React uses object equality checks to determine when to re-render, and mutations won't trigger updates

---

How does React Strict Mode help detect impure component behavior during development?

# Correct

It double-invokes functions like render methods to expose side effects

#

It automatically fixes impure functions

#

It prevents components from rendering if they contain side effects

#

It logs warnings for every function call in components

---

What is the primary purpose of the `useEffect` Hook?

#

To manage component state

#

To create references to DOM elements

# Correct

To perform side effects in function components

#

To optimize component rendering performance

---

What is the purpose of returning a function when using the `useEffect` Hook?

#

To specify when the effect should run

#

To handle errors that occur within the effect

#

To optimize the performance of the effect

# Correct

To clean up resources when the component unmounts or dependencies change

---

When should you use a `useRef` Hook instead of `useState`?

# Correct

When you need to store a mutable value that doesn't trigger re-renders

#

When you need to store complex objects

#

When you need to share state between components

#

When you need to validate user input

---

When should you use context instead of prop drilling?

#

When you need to share state between sibling components

#

When you want to improve component rendering performance

# Correct

When passing props through multiple intermediate components that don't use them

#

When you need to store complex state logic

---

Given the following code:

```jsx
function Accordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div>
      <Panel isActive={activeIndex === 0} onShow={() => setActiveIndex(0)} />
      <Panel isActive={activeIndex === 1} onShow={() => setActiveIndex(1)} />
    </div>
  );
}
```

What is true about panel state management?

# Correct

The parent component controls which panel is active

#

Both panels can be active simultaneously

#

Each panel manages its own active state

#

The panels share state through a context provider

---

How can you intentionally reset a component's state when its props change?

# Correct

Pass a `key` prop derived from the changing value

#

Use `useEffect` to update state when props change

#

Make the component fully controlled by its parent

#

Use `componentDidMount` to reset state

---

The following component tracks redundant state:

```jsx
function UserProfile() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [fullName, setFullName] = useState("");

  const updateFirstName = (name) => {
    setFirstName(name);
    setFullName(`${name} ${lastName}`);
  };

  return (
    <input
      value={firstName}
      onChange={(e) => updateFirstName(e.target.value)}
    />
  );
}
```

How can it be improved?

# Correct

Derive `fullName` during rendering instead of storing it in state

#

Use a single state object for all name fields

#

Keep all states for explicit control over each field

#

Use `useReducer` for all name-related state

---

Which of these follows all requirements for a valid custom React Hook?

#

```jsx
function useCounter() {
  let count = 0;
  return () => ++count;
}
```

#

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  return count;
}
```

#

```jsx
const useCounter = () => {
  return Math.random();
};
```

# Correct

```jsx
function useCounter() {
  const [count, setCount] = useState(0);
  return [count, () => setCount((c) => c + 1)];
}
```

---

According to React's guidelines, when is it appropriate to use `useEffect`?

# Correct

To synchronize with external systems (APIs, DOM, timers)

#

To calculate derived state from props or other state

#

To handle user interactions like clicks or form submissions

#

To transform data before rendering

---

Given the following code:

```jsx
function ChatRoom({ roomId }) {
  const [serverUrl] = useState("https://localhost:3000");

  useEffect(() => {
    const connection = createConnection(serverUrl, roomId);
    connection.connect();
    return () => connection.disconnect();
  }, []);
}
```

What's missing in the Effect dependencies?

# Correct

Both `roomId` and `serverUrl` are missing

#

Only `roomId` is missing

#

Only `serverUrl` is missing

#

Nothing is missing

---

Which statement best reflects React's recommended mindset for writing Effects?

#

Think about when the component mounts, updates, and unmounts

#

Use Effects to respond to prop or state changes imperatively

# Correct

Treat each Effect as an independent synchronization process that should start/stop whenever its dependencies change

#

Consider Effects as lifecycle Hooks that replace class component methods

---

Which pattern correctly types a button component's props to require a `label` (string) and make `size` optional?

#

```tsx
interface ButtonProps {
  label?: string;
  size: "small" | "medium" | "large";
}
```

#

```tsx
type ButtonProps = {
  label: string | undefined;
  size: "small" | "medium" | "large";
};
```

#

```tsx
type ButtonProps = {
  label: string;
  size: "small" | "medium" | "large" | undefined;
};
```

# Correct

```tsx
interface ButtonProps {
  label: string;
  size?: "small" | "medium" | "large";
}
```

---

Which TypeScript prop type correctly allows a component to receive any valid JSX children?

# Correct

```tsx
type Props = { children: React.ReactNode };
```

#

```tsx
type Props = { children: React.ReactElement };
```

#

```tsx
type Props = { children: JSX.Element };
```

#

```tsx
type Props = { children: string };
```

---

What does the `useParams` hook return in React Router?

#

The current URL query string as a string

#

The full pathname of the current route

# Correct

An object with key/value pairs of the dynamic URL segments

#

A function to navigate to a parameterized route

---

What does `useNavigate` return in React Router?

# Correct

A function you can call to programmatically navigate to a different route

#

The current URL path as a string

#

An object containing the current route's params and query string

#

A component for rendering navigation links
