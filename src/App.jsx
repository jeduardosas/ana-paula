import { BrowserRouter, Route, Routes } from "react-router-dom";
import Invitacion from "./pages/Invitacion";
import NotFound from "./pages/NotFound";
import Generador from "./pages/Generador";

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Invitacion />} />
          <Route path="/notfound" element={<NotFound /> } />
          <Route path="/generador" element={<Generador /> } />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
