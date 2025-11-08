import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AgentProfilesPage from "./pages/AgentProfilesPage";
import VirtualTourPage from "./pages/VirtualTourPage";
import { PropertySearchProvider, PropertyComparisonProvider } from "./components";

function App() {
  return (
    <PropertySearchProvider>
      <PropertyComparisonProvider>
        <BrowserRouter>
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/agents" element={<AgentProfilesPage />} />
  <Route path="/virtual-tour" element={<VirtualTourPage />} />
</Routes>
        </BrowserRouter>
      </PropertyComparisonProvider>
    </PropertySearchProvider>
  );
}

export default App;
