import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import Index from "./pages/Index";
import Normas from "./pages/Normas";
import ConcursoRelatos from "./pages/ConcursoRelatos";
import FAQ from "./pages/FAQ";
import Equipo from "./pages/Equipo";
import Munchs from "./pages/Munchs";
import NotFound from "./pages/NotFound";
import RelatoPrimerPremio from "@/pages/RelatoPrimerPremio";
import RelatoSegundoPremio from "@/pages/RelatoSegundoPremio";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/munchs" element={<Munchs />} />
          <Route path="/normas" element={<Normas />} />
          <Route path="/concurso-relatos-erotikos" element={<ConcursoRelatos />} />
          <Route path="/equipo" element={<Equipo />} />
          <Route path="/faq" element={<FAQ />} />
          <Route
  path="/relatos/el-castillo-de-las-siete-salas"
  element={<RelatoSegundoPremio />}
/>
<Route
  path="/relatos/lo-que-las-cuerdas-desatan"
  element={<RelatoPrimerPremio />}
/>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
