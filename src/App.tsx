import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { AuthGuard } from "./components/AuthGuard";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Inbox from "./pages/Inbox";
import Campaigns from "./pages/Campaigns";
import Templates from "./pages/Templates";
import Contacts from "./pages/Contacts";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          
          {/* Protected routes */}
          <Route path="/" element={
            <AuthGuard>
              <MainLayout>
                <Navigate to="/dashboard" replace />
              </MainLayout>
            </AuthGuard>
          } />
          
          <Route path="/dashboard" element={
            <AuthGuard>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </AuthGuard>
          } />
          
          <Route path="/inbox" element={
            <AuthGuard>
              <MainLayout>
                <Inbox />
              </MainLayout>
            </AuthGuard>
          } />
          
          <Route path="/campaigns" element={
            <AuthGuard>
              <MainLayout>
                <Campaigns />
              </MainLayout>
            </AuthGuard>
          } />
          
          <Route path="/templates" element={
            <AuthGuard>
              <MainLayout>
                <Templates />
              </MainLayout>
            </AuthGuard>
          } />
          
          <Route path="/contacts" element={
            <AuthGuard>
              <MainLayout>
                <Contacts />
              </MainLayout>
            </AuthGuard>
          } />
          
          <Route path="/settings" element={
            <AuthGuard>
              <MainLayout>
                <Settings />
              </MainLayout>
            </AuthGuard>
          } />
          
          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
