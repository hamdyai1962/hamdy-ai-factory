import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/shared/ProtectedRoute";

import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import PlaygroundPage from "./pages/PlaygroundPage";
import WorkflowsPage from "./pages/WorkflowsPage";
import MarketplacePage from "./pages/MarketplacePage";
import AnalyticsPage from "./pages/AnalyticsPage";
import ApiPage from "./pages/ApiPage";
import MemoryPage from "./pages/MemoryPage";
import ScheduledTasksPage from "./pages/ScheduledTasksPage";
import PromptStudioPage from "./pages/PromptStudioPage";
import LiveDashboardPage from "./pages/LiveDashboardPage";
import SettingsPage from "./pages/SettingsPage";
import FactoryMaintenancePage from "./pages/FactoryMaintenancePage";
import PluginStorePage from "./pages/PluginStorePage";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="/auth" element={<AuthPage/>}/>
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage/></ProtectedRoute>}/>
        <Route path="/playground" element={<ProtectedRoute><PlaygroundPage/></ProtectedRoute>}/>
        <Route path="/workflows" element={<ProtectedRoute><WorkflowsPage/></ProtectedRoute>}/>
        <Route path="/marketplace" element={<ProtectedRoute><MarketplacePage/></ProtectedRoute>}/>
        <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage/></ProtectedRoute>}/>
        <Route path="/api" element={<ProtectedRoute><ApiPage/></ProtectedRoute>}/>
        <Route path="/memory" element={<ProtectedRoute><MemoryPage/></ProtectedRoute>}/>
        <Route path="/scheduled-tasks" element={<ProtectedRoute><ScheduledTasksPage/></ProtectedRoute>}/>
        <Route path="/prompt-studio" element={<ProtectedRoute><PromptStudioPage/></ProtectedRoute>}/>
        <Route path="/live-dashboard" element={<ProtectedRoute><LiveDashboardPage/></ProtectedRoute>}/>
        <Route path="/settings" element={<ProtectedRoute><SettingsPage/></ProtectedRoute>}/>
        <Route path="/factory-maintenance" element={<ProtectedRoute><FactoryMaintenancePage/></ProtectedRoute>}/>
        <Route path="/plugins" element={<ProtectedRoute><PluginStorePage/></ProtectedRoute>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </AuthProvider>
  );
}
