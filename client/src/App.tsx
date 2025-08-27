import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Home from "@/pages/Home";
import Dashboard from "@/pages/Dashboard";
import Stores from "@/pages/Stores";
import DailyStack from "@/pages/DailyStack";
import Earn from "@/pages/Earn";
import EarnNew from "@/pages/EarnNew";
import Blog from "@/pages/Blog";
import Help from "@/pages/Help";
import WalletBalance from "@/pages/WalletBalance";
import WalletActivity from "@/pages/WalletActivity";
import ProfileSettings from "@/pages/ProfileSettingsNew";
import LinkedCards from "@/pages/LinkedCards";
import Taxes from "@/pages/Taxes";
import LoginPage from "@/pages/LoginPage";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";
import Cookies from "@/pages/Cookies";
import Arcade from "@/pages/Arcade";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Public routes accessible to everyone */}
      <Route path="/earn" component={EarnNew} />
      <Route path="/earn-old" component={Earn} />
      <Route path="/stores" component={Stores} />
      <Route path="/arcade" component={Arcade} />
      <Route path="/blog" component={Blog} />
      <Route path="/help" component={Help} />
      <Route path="/login" component={LoginPage} />
      <Route path="/terms" component={Terms} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/cookies" component={Cookies} />
      
      {/* Main route - authenticated vs non-authenticated */}
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/daily-stack" component={DailyStack} />
          
          {/* Protected wallet routes */}
          <Route path="/wallet/balance" component={WalletBalance} />
          <Route path="/wallet/activity" component={WalletActivity} />
          
          {/* Protected profile routes */}
          <Route path="/profile/settings" component={ProfileSettings} />
          <Route path="/profile/linked-cards" component={LinkedCards} />
          <Route path="/profile/taxes" component={Taxes} />
        </>
      )}
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </I18nextProvider>
  );
}

export default App;
