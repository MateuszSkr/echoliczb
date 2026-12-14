import { BrowserRouter as Router, Route } from "react-router-dom";
import { Routes as Switch } from "react-router-dom";
import Stats from "./pages/Stats";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <Switch>
        <Route path="/" element={<Home />} />
        <Route path="/:regionType" element={<Stats />} />
      </Switch>
    </Router>
  );
}

export default App;
