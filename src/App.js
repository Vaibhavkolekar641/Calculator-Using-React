import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Calculator from "./Calculator";
import About from "./About";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Calculator</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<Calculator />}
        />

        <Route
          path="/about"
          element={<About />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;