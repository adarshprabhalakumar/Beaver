import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ProgramsPage from "@/pages/Programs";
import BhagavataSaptaham from "@/pages/BhagavataSaptaham";
import BhagavataSatram from "@/pages/BhagavataSatram";
import RamayanaNavaha from "@/pages/RamayanaNavaha";
import BhagavadGitaJnana from "@/pages/BhagavadGitaJnana";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/programs" component={ProgramsPage} />
      <Route path="/saptaham" component={BhagavataSaptaham} />
      <Route path="/satram" component={BhagavataSatram} />
      <Route path="/ramayana" component={RamayanaNavaha} />
      <Route path="/gita" component={BhagavadGitaJnana} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
