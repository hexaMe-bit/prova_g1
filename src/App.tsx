import { Home } from "./Pages/Home";
import { BrowserRouter, Route } from "react-router-dom";
import NavBar from "./Elements/NavBar";

import "./App.css";
import FavoritosProvider from "./components/Favoritos";

function App() {
  return (
    <FavoritosProvider>
      <div className="app-container">
        <NavBar></NavBar>
        <main>
          <BrowserRouter>
            <Route path="/home" element={<Home />}></Route>
            <Route path="/favoritos" element={}></Route>
          </BrowserRouter>
        </main>
      </div>
    </FavoritosProvider>
  );
}

export default App;
