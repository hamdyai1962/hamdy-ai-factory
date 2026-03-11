import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/LocalAuthContext";
import { useAuth } from "./context/LocalAuthContext";

import StunningLandingPage from "./pages/StunningLandingPage";
import SuperLandingPage from "./pages/SuperLandingPage";
import UltimateLandingPage from "./pages/UltimateLandingPage";
import DemoLandingPage from "./pages/DemoLandingPage";
import DashboardPage from "./pages/DashboardPage";
import FactoryMaintenancePage from "./pages/FactoryMaintenancePage";
import SwarmControlPage from "./pages/SwarmControlPage";
import OwnerDashboard from "./pages/OwnerDashboard";
import FactoryFeaturesPage from "./pages/FactoryFeaturesPage";
import UltimateShowcasePage from "./pages/UltimateShowcasePage";
import EnterpriseTechPage from "./pages/EnterpriseTechPage";
import ResearchToolsPage from "./pages/ResearchToolsPage";
import MemoryRAGToolsPage from "./pages/MemoryRAGToolsPage";
import CodeDataToolsPage from "./pages/CodeDataToolsPage";
import ResearchImageToolsPage from "./pages/ResearchImageToolsPage";
import VideoAudioToolsPage from "./pages/VideoAudioToolsPage";
import ReasoningAgentToolsPage from "./pages/ReasoningAgentToolsPage";
import CloudSecurityToolsPage from "./pages/CloudSecurityToolsPage";
import AutomationLearningToolsPage from "./pages/AutomationLearningToolsPage";
import TopModelsAGIPage from "./pages/TopModelsAGIPage";
import AgentSwarmScalingPage from "./pages/AgentSwarmScalingPage";
import SwarmSystemCompletePage from "./pages/SwarmSystemCompletePage";
import ResearchSystemPage from "./pages/ResearchSystemPage";
import ArchitectureIntelligencePage from "./pages/ArchitectureIntelligencePage";
import GlobalPlatformRoadmapPage from "./pages/GlobalPlatformRoadmapPage";
import SupremeAIFactory2026Page from "./pages/SupremeAIFactory2026Page";
import WorldClassFactoryPage from "./pages/WorldClassFactoryPage";
import UltimateAgentSystemPage from "./pages/UltimateAgentSystemPage";
import SuperUltimateFactoryPage from "./pages/SuperUltimateFactoryPage";
import OmniDimensionalPage from "./pages/OmniDimensionalPage";
import ResearchComplexPage from "./pages/ResearchComplexPage";
import EnterpriseSuitePage from "./pages/EnterpriseSuitePage";
import CuttingEdgeTechPage from "./pages/CuttingEdgeTechPage";
import CompleteEcosystemPage from "./pages/CompleteEcosystemPage";
import AgentChat from "./components/chat/AgentChat";
import NotFound from "./pages/NotFound";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0F172A' }}>
        <div className="text-white text-xl">جاري التحميل...</div>
      </div>
    );
  }
  
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<UltimateLandingPage/>}/>
        <Route path="/demo" element={<DemoLandingPage/>}/>
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardPage/>
          </ProtectedRoute>
        }/>
        <Route path="/maintenance" element={
          <ProtectedRoute>
            <FactoryMaintenancePage/>
          </ProtectedRoute>
        }/>
        <Route path="/swarm" element={
          <ProtectedRoute>
            <SwarmControlPage/>
          </ProtectedRoute>
        }/>
        <Route path="/owner" element={
          <ProtectedRoute>
            <OwnerDashboard/>
          </ProtectedRoute>
        }/>
        <Route path="/features" element={<FactoryFeaturesPage/>}/>
        <Route path="/ultimate" element={<UltimateShowcasePage/>}/>
        <Route path="/enterprise" element={<EnterpriseTechPage/>}/>
        <Route path="/research" element={<ResearchToolsPage/>}/>
        <Route path="/memory-rag" element={<MemoryRAGToolsPage/>}/>
        <Route path="/code-data" element={<CodeDataToolsPage/>}/>
        <Route path="/research-image" element={<ResearchImageToolsPage/>}/>
        <Route path="/video-audio" element={<VideoAudioToolsPage/>}/>
        <Route path="/reasoning-agent" element={<ReasoningAgentToolsPage/>}/>
        <Route path="/cloud-security" element={<CloudSecurityToolsPage/>}/>
        <Route path="/automation-learning" element={<AutomationLearningToolsPage/>}/>
        <Route path="/top-models-agi" element={<TopModelsAGIPage/>}/>
        <Route path="/swarm-scaling" element={<AgentSwarmScalingPage/>}/>
        <Route path="/swarm-system" element={<SwarmSystemCompletePage/>}/>
        <Route path="/research-system" element={<ResearchSystemPage/>}/>
        <Route path="/architecture-intelligence" element={<ArchitectureIntelligencePage/>}/>
        <Route path="/platform-roadmap" element={<GlobalPlatformRoadmapPage/>}/>
        <Route path="/supreme-factory" element={<SupremeAIFactory2026Page/>}/>
        <Route path="/world-class" element={<WorldClassFactoryPage/>}/>
        <Route path="/ultimate-agent" element={<UltimateAgentSystemPage/>}/>
        <Route path="/super-ultimate" element={<SuperUltimateFactoryPage/>}/>
        <Route path="/omni-dimensional" element={<OmniDimensionalPage/>}/>
        <Route path="/research-complex" element={<ResearchComplexPage/>}/>
        <Route path="/enterprise-suite" element={<EnterpriseSuitePage/>}/>
        <Route path="/cutting-edge" element={<CuttingEdgeTechPage/>}/>
        <Route path="/complete-ecosystem" element={<CompleteEcosystemPage/>}/>
        <Route path="/chat/:agentId" element={
          <ProtectedRoute>
            <AgentChatWrapper/>
          </ProtectedRoute>
        }/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </AuthProvider>
  );
}

function AgentChatWrapper() {
  const { user } = useAuth();
  const agentId = window.location.pathname.split('/chat/')[1];
  
  if (!agentId) {
    return <Navigate to="/dashboard" />;
  }
  
  return <AgentChat agentId={agentId} onBack={() => window.location.href = '/dashboard'} />;
}
