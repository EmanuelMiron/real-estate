import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PropertiesPage from "./pages/PropertiesPage";
import CalculatorPage from "./pages/CalculatorPage";
import VirtualTourPage from "./pages/VirtualTourPage";
import AgentProfilesPage from "./pages/AgentProfilesPage";
import ContactPage from "./pages/ContactPage";
import { PropertySearchProvider, PropertyComparisonProvider } from "./components";

function App() {
  return (
    <PropertySearchProvider>
      <PropertyComparisonProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/properties" element={<PropertiesPage />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/virtual-tour" element={<VirtualTourPage />} />
            <Route path="/agents" element={<AgentProfilesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </BrowserRouter>
      </PropertyComparisonProvider>
    </PropertySearchProvider>
  );
}

export default App;
