import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import AdminPage from "@/pages/Admin";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { MandirShowcase } from "@/components/MandirShowcase";
import { TableTops } from "@/components/TableTops";
import { InlayWork } from "@/components/InlayWork";
import { CustomDesigns } from "@/components/CustomDesigns";
import { ModelViewer3D } from "@/components/ModelViewer3D";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { LuxuryCursor } from "@/components/LuxuryCursor";
import { GoldenParticles } from "@/components/GoldenParticles";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="w-full flex flex-col min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <MandirShowcase />
        <TableTops />
        <InlayWork />
        <CustomDesigns />
        <ModelViewer3D />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/admin" component={AdminPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LuxuryCursor />
        <GoldenParticles />
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
