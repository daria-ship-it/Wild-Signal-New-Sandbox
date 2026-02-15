import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CustomCursor } from "@/components/CustomCursor";
import { SoundToggle } from "@/components/SoundToggle";
import { WebMCPProvider } from "@/components/WebMCPProvider";
import Home from "@/pages/Home";
import Dispatches from "@/pages/Dispatches";
import BlogPost from "@/pages/BlogPost";
import Jobs from "@/pages/Jobs";
import JobDetail from "@/pages/JobDetail";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/dispatches" component={Dispatches} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/jobs" component={Jobs} />
      <Route path="/jobs/:slug" component={JobDetail} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WebMCPProvider>
          <CustomCursor style="gradient-dot" />
          <Toaster />
          <SoundToggle />
          <Router />
        </WebMCPProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
