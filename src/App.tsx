import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/lib/i18n";
import Index from "./pages/Index";
import Tour3D from "./pages/Tour3D";
import ImmobilienWebsite from "./pages/ImmobilienWebsite";
import GoogleProfile from "./pages/GoogleProfile";
import References from "./pages/References";
import TourLibrary from "./pages/TourLibrary";
import About from "./pages/About";
import Kontakt from "./pages/Kontakt";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/Datenschutz";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/virtuelle-rundgaenge" element={<Tour3D />} />
            <Route path="/premium-websites" element={<ImmobilienWebsite />} />
            <Route path="/google-unternehmensprofile" element={<GoogleProfile />} />
            <Route path="/referenzen" element={<References />} />
            <Route path="/tour-bibliothek" element={<TourLibrary />} />
            <Route path="/ueber-uns" element={<About />} />
            <Route path="/kontakt" element={<Kontakt />} />
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
            <Route path="/3d-tour" element={<Navigate to="/virtuelle-rundgaenge" replace />} />
            <Route path="/immobilien-website" element={<Navigate to="/premium-websites" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
