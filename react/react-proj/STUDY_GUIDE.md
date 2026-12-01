# React Project Study Guide

This guide explains the current React + Vite project: how it starts, what each source file does, how the player cards are created, and how the styles work. It also includes short answers you can use when someone asks you about the code.

## 1. What the app does

The app displays:

- The heading “This App is for celebrities”
- “Name: Social Media”
- “Welcome to The Game”
- Four player cards, each showing a name, ID, and team

The player data is written directly in the app. It is not loaded from a server or database.

## 2. How the app starts

The browser follows this path:

1. `index.html` provides the page and an empty element: `<div id="root"></div>`.
2. `index.html` loads `/src/main.jsx`.
3. `main.jsx` finds the root element and asks React to render the `App` component inside it.
4. `App` renders the page and its child components.

The basic setup in `src/main.jsx` is:

```jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- `createRoot` connects React to the HTML element whose ID is `root`.
- `<App />` is the top-level component.
- `StrictMode` enables additional development checks. It does not add visible UI.
- `index.css` is imported here, so its global styles apply throughout the app.

## 3. Understanding `src/App.jsx`

### Importing the card styles

```jsx
import "./App.css";
```

This loads the app-specific stylesheet. The player card class names in the JSX must match the selectors in `App.css`.

### The `App` component

```jsx
function App() {
  return (
    <>
      <h1>This App is for celebrities</h1>
      <Data ob="Social Media" />
      <App2 />
      <Players />
    </>
  );
}
```

- A React component is a JavaScript function that returns JSX.
- JSX looks like HTML, but it is written inside JavaScript and describes what React should display.
- `<Data ob="Social Media" />`, `<App2 />`, and `<Players />` are child components.
- `<>...</>` is a fragment. It groups elements without adding an extra HTML element to the page.
- In JSX, component names start with a capital letter.

### Passing and reading a prop

```jsx
function Data(prop) {
  return <h2>Name: {prop.ob}</h2>;
}
```

The `Data` component receives props (values passed into a component). The parent passes the `ob` prop with the value `"Social Media"`. `prop.ob` reads that value. Curly braces put a JavaScript expression into JSX.

The parameter is named `prop` here; `props` is a common conventional name:

```jsx
function Data(props) {
  return <h2>Name: {props.ob}</h2>;
}
```

### A simple component

```jsx
function App2() {
  return <h3>Welcome to The Game</h3>;
}
```

`App2` returns one heading and has no props, state, or other logic.

### The player data

`Players` defines an array of objects. Each object represents one player and has an `id`, `name`, and `team`.

```jsx
const playersData = [
  { id: 100, name: "Kathadi Club", team: "Instagram" },
  { id: 101, name: "VJ Sidhu vlogs", team: "Youtube" },
  { id: 102, name: "Cyber thamizha", team: "Youtube" },
  { id: 103, name: "Manikandan", team: "Instagram" },
];
```

`const` prevents reassigning the `playersData` variable. The objects in this example are static sample data.

### Creating a card for every player

```jsx
{playersData.map((player) => (
  <article className="player-card" key={player.id}>
    <h3>{player.name}</h3>
    <p><strong>ID:</strong> {player.id}</p>
    <p><strong>Team:</strong> {player.team}</p>
  </article>
))}
```

- `map` goes through the array and returns one JSX card for each player.
- `player` is the current object in that iteration.
- `player.name`, `player.id`, and `player.team` insert that player's values into the card.
- `className` assigns a CSS class. JSX uses `className` instead of HTML's `class`.
- `key={player.id}` gives each repeated card a stable, unique identifier. React uses keys to track list items when a list changes.
- `<article>` is a semantic HTML element for a self-contained piece of content.
- `<strong>` emphasizes the ID and team labels.

If a new player is added to the array with a unique ID, `map` automatically creates another card.

## 4. Understanding the styles

### `src/App.css`

The card layout is controlled by these selectors:

- `.players-grid` makes a CSS Grid container. `repeat(auto-fit, minmax(220px, 1fr))` fits as many columns as possible while keeping columns at least 220 pixels wide. On smaller screens, the cards wrap into fewer columns.
- `gap: 16px` adds space between cards.
- `max-width: 900px` keeps the grid from stretching too wide.
- `.player-card` adds padding, a border, rounded corners, a background, and a shadow to each card.
- `.player-card h3` styles the player name.
- `.player-card p + p` adds space above a paragraph that follows another paragraph, separating the ID and team rows.

The same file also contains styles such as `.hero`, `.counter`, and `#next-steps` from the starter template. The current `App.jsx` does not use those classes or IDs, so they do not style the current player-card UI.

### `src/index.css`

This file contains global styles:

- `:root` defines reusable color, font, and shadow variables, such as `--text`, `--bg`, and `--border`.
- The `prefers-color-scheme: dark` media query changes the variables when the user's device prefers a dark theme.
- `body` removes the browser's default outer margin.
- `#root` sets the app's maximum width, centers it, and establishes the main page layout.
- The `h1`, `h2`, and `p` rules set shared typography and spacing.
- The `@media (max-width: 1024px)` rules adjust some styles for narrower screens.

CSS custom properties are read using `var(--variable-name)`. For example, `color: var(--text-h)` uses the heading color defined in `:root`.

## 5. Other project files

- `index.html`: the browser's HTML entry page; it contains the `root` element and loads `main.jsx`.
- `src/main.jsx`: imports global CSS and mounts the React app.
- `src/home.jsx`: defines and exports a `Home` component, but it is not currently imported or rendered by `App`.
- `vite.config.js`: configures Vite and enables its React plugin.
- `package.json`: lists project dependencies and commands.
- `package-lock.json`: records the exact dependency tree used by npm.
- `public/`: contains static public files, including icons.
- `src/assets/`: contains image assets. The current player-card component does not use these images.

## 6. Running and checking the app

Run these commands from the project folder:

```powershell
cd D:\AI\react\react-proj
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`.

Other useful commands:

```powershell
npm run build   # Build the app for production
npm run lint    # Check the code with Oxlint
npm run preview # Preview a production build
```

## 7. Questions staff may ask

**What is a React component?**  
A reusable function that returns JSX describing part of the user interface.

**What are props?**  
Inputs passed from a parent component to a child component. Here, `Data` receives the `ob` prop.

**What does `map` do here?**  
It converts each player object in `playersData` into a player card.

**Why does each card have a `key`?**  
React needs a stable unique key to identify each item in a rendered list. The player ID is used because it is unique for each player.

**How do the cards get their appearance?**  
The JSX assigns the `player-card` class, and the matching CSS selector in `App.css` adds the card styling.

**Is the player information coming from an API?**  
No. The four player objects are currently hard-coded in `Players`. An API or database could be connected later.

**What does `StrictMode` do?**  
It enables extra checks during development to help find potential problems. It is not a visible part of the page.

**What is the difference between `App.css` and `index.css`?**  
`App.css` contains styles specific to the app's components, such as player cards. `index.css` contains global page styles.

**What is Vite used for?**  
Vite runs the development server and builds the React app for production.

## 8. Short presentation answer

“This is a React app built with Vite. `main.jsx` mounts the `App` component into the root element in `index.html`. The app uses small components for the page heading and details. The `Players` component stores player objects in an array and uses `map` to display each object as a card. Each card uses its player ID as a React key. `App.css` styles the responsive card grid, while `index.css` provides global styles and light/dark color preferences.”

## 9. Complete topic checklist for this folder

Use this as a revision checklist. These are the concepts that appear in the project's application code, styles, and configuration.

### JavaScript and React topics

| Topic | Where it appears | What to remember |
|---|---|---|
| ES modules | `src/main.jsx`, `src/App.jsx`, `src/home.jsx`, `vite.config.js` | `import` brings in code or styles; `export default` makes a component available to another file. |
| Function components | `App`, `Data`, `App2`, and `Players` in `src/App.jsx`; `Home` in `src/home.jsx` | A component is a JavaScript function that returns JSX. |
| JSX | All React components | JSX describes UI with HTML-like tags inside JavaScript. Use `{}` to insert JavaScript values or expressions. |
| Fragments | `App` and `Players` in `src/App.jsx` | `<>...</>` groups sibling elements without adding a wrapper element to the rendered HTML. |
| Component composition | `App` in `src/App.jsx` | The page is assembled by rendering smaller components such as `<Data />`, `<App2 />`, and `<Players />`. |
| Props | `Data` in `src/App.jsx` | Props pass information from a parent to a child; `ob="Social Media"` is read as `prop.ob`. |
| Arrays and objects | `playersData` in `Players` | The array stores multiple player records; each object groups that player's ID, name, and team. |
| `const` | `playersData` in `Players` | Prevents reassigning the variable. It does not make the contents of an object or array deeply immutable. |
| Arrow functions and callbacks | The `map` expression in `Players` | `(player) => (...)` is a callback called once for every array item. |
| Array `map` | `Players` in `src/App.jsx` | Transforms each data record into a JSX card; it returns a new array rather than changing the original array. |
| List keys | `key={player.id}` in `Players` | A unique, stable key helps React match list elements between renders. |
| JavaScript expressions in JSX | `{player.name}`, `{player.id}`, `{player.team}` | Curly braces evaluate JavaScript and display the resulting value. |
| Default exports | `src/App.jsx`, `src/home.jsx` | `export default` exposes the main component from that file. `Home` is exported but is not currently rendered. |
| React Strict Mode | `src/main.jsx` | Development-time checks help reveal potential problems; Strict Mode does not render a visible element. |
| Hooks, state, and events | Not currently used | The app has no `useState`, `useEffect`, buttons, or event handlers. The current player list is static. |

### HTML and accessibility-related topics

| Topic | Where it appears | What to remember |
|---|---|---|
| HTML document shell | `index.html` | Provides metadata, page title, favicon, the `root` mount point, and the script entry. |
| React mount point | `<div id="root"></div>` in `index.html` | React renders the component tree inside this element. |
| Headings | `h1`, `h2`, and `h3` in `src/App.jsx` | Heading levels describe the page's content structure, not just text size. |
| Semantic elements | `main`, `article`, `p`, and `strong` in the app | These elements give content meaning; an `article` represents a self-contained player card. |
| HTML attributes in JSX | `className` and `key` in `src/App.jsx` | JSX uses `className` for CSS classes. `key` is a React list attribute and is not rendered as a normal HTML attribute. |

### CSS topics

| Topic | Where it appears | What to remember |
|---|---|---|
| Global and component styles | `src/index.css` and `src/App.css` | `index.css` styles the page globally; `App.css` includes component-specific styling. |
| CSS class selectors | `.players-grid`, `.player-card` in `src/App.css` | A dot selects elements whose `className` matches the class. |
| ID selectors | `#root`, `#center`, and others in the CSS | A hash selects an element by ID. The `#root` rule is used; some starter-template IDs are not in the current JSX. |
| Descendant and adjacent sibling selectors | `.player-card h3`, `.player-card p + p` | A space selects a nested element; `+` selects the next matching sibling. |
| CSS custom properties | `:root` rules in `src/index.css` | Variables such as `--border` are declared once and reused with `var(--border)`. |
| Box model | Card padding, borders, and `box-sizing` | Content, padding, and borders contribute to element size; `box-sizing: border-box` includes padding and borders in the declared width. |
| Flexbox | `#root` in `src/index.css` | `display: flex` with `flex-direction: column` lays out the root's children vertically. |
| CSS Grid | `.players-grid` in `src/App.css` | Grid arranges player cards in rows and columns. |
| Responsive grid | `repeat(auto-fit, minmax(220px, 1fr))` | Columns adapt to available space; each column tries to be at least 220px wide and shares remaining space. |
| Spacing and sizing | `gap`, `margin`, `padding`, `width`, and `max-width` | These properties control gaps, outer spacing, inner spacing, and layout bounds. |
| Borders and shadows | `.player-card` | A border, rounded corners, and shadow create the visual card treatment. |
| Media queries | `@media` rules in `src/index.css` and `src/App.css` | Apply styles conditionally, such as for small screens or a user's dark color preference. |
| Dark color preference | `@media (prefers-color-scheme: dark)` in `src/index.css` | Replaces the theme variables when the operating system requests dark mode. |
| Pseudo-classes and pseudo-elements | `:hover`, `:focus-visible`, `::before`, `::after` in starter CSS | These style interactive states or generated decorative content. The related starter-template elements are not currently rendered by `App`. |
| Transitions and transforms | Starter selectors such as `.counter` and `.hero` in `src/App.css` | These demonstrate CSS animation/positioning techniques but are not used by the current player-card UI. |

### Build tools and project configuration

| Topic | Where it appears | What to remember |
|---|---|---|
| npm scripts | `scripts` in `package.json` | `dev` starts Vite, `build` creates production files, `lint` runs Oxlint, and `preview` serves a production build locally. |
| Runtime dependencies | `react` and `react-dom` in `package.json` | React provides component and rendering APIs; React DOM connects React to the browser. |
| Development dependencies | `vite`, `@vitejs/plugin-react`, `oxlint`, and type packages in `package.json` | These support local development, React transformation, linting, and editor/type information. |
| Vite development server | `vite.config.js` and the `dev` script | Serves the app locally and supports fast refresh during development. |
| Vite React plugin | `plugins: [react()]` in `vite.config.js` | Enables React-specific handling in Vite. |
| Production build | `npm run build` | Vite bundles the app into the `dist` directory for deployment. |
| Linting | `npm run lint` and `.oxlintrc.json` | Oxlint checks code; the config enables React and Oxc rules, including a Rules of Hooks error. |
| Lock file | `package-lock.json` | Records resolved dependency versions so installs are reproducible. |
| Ignore rules | `.gitignore` | Keeps generated or local files such as `node_modules`, `dist`, logs, and editor settings out of Git. |
| Static public assets | `public/` | Files here are served directly; for example, `index.html` refers to `/favicon.svg`. |
| Imported source assets | `src/assets/` | Assets can be imported and bundled by Vite. The current `App` does not use these images. |
| Starter documentation | `README.md` | Describes the original React + Vite template; the app-specific explanation is in this study guide. |

## 10. Important limits of the current app

- Player records are hard-coded; there is no API, database, or form to add players.
- There is no state management or interactivity yet.
- `Home` in `src/home.jsx` is exported but not imported by `App`.
- Some CSS selectors are leftovers from the Vite starter template and have no matching element in the current UI.
- The `public/icons.svg` and `src/assets/` image files are not used by the current player cards.

## 11. Short answers to additional questions

**Why use an array of objects for players?**  
An array holds multiple players, and each object keeps one player's related fields together.

**Does `const` make the player list unchangeable?**  
It prevents assigning a different value to `playersData`. JavaScript arrays and objects can still be mutated unless additional measures are used.

**What does `auto-fit` do in the grid?**  
It lets CSS fit as many columns as possible into the available width, so the cards can adapt to different screen sizes.

**What is the difference between `margin` and `padding`?**  
Margin is space outside an element; padding is space between its content and its border.

**Where does the browser get the favicon?**  
`index.html` links to `/favicon.svg`, which is served from the `public` folder.

**Is `Home` part of the visible app?**  
No. It is defined and exported in `src/home.jsx`, but `App.jsx` does not import or render it.

**What is the purpose of `npm run lint`?**  
It runs Oxlint to find code issues based on the project's lint configuration.