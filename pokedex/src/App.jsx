import { BrowserRouter } from "react-router";

import { loadFromLocalStorage } from './store/index';

import Router from "./Router"

function App() {
  loadFromLocalStorage();
  return (
    // basename hace que las rutas funcionen dentro de /pokedex/ en GitHub Pages
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Router />
    </BrowserRouter>
  )
}

export default App
