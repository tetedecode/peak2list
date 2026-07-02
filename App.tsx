import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate, Outlet } from "react-router-dom";
import GoldenCursor from "@/components/ui/GoldenCursor";
import { SystemBanner } from "@/components/system/SystemBanner";
import { AuthProvider } from "@/hooks/useAuth";
import { OrgProvider } from "@/contexts/OrgContext";
import { PrivateModeProvider } from "@/hooks/usePrivateMode";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import CreateListing from "./pages/dashboard/CreateListing";
import History from "./pages/dashboard/History";
import Settings from "./pages/dashboard/Settings";
import Help from "./pages/dashboard/Help";
import ImageGeneration from "./pages/dashboard/ImageGeneration";
import AdminPanel from "./pages/dashboard/AdminPanel";
import Ideas from "./pages/dashboard/Ideas";
import BlogAdmin from "./pages/dashboard/BlogAdmin";
import AvatarPage from "./pages/dashboard/Avatar";
import AvatarCreatePage from "./pages/dashboard/AvatarCreate";
import AvatarMyAvatarsPage from "./pages/dashboard/AvatarMyAvatars";
import AvatarTryOnPage from "./pages/dashboard/AvatarTryOn";
import AvatarTryOnHistoryPage from "./pages/dashboard/AvatarTryOnHistory";
import MyBackgroundsPage from "./pages/dashboard/MyBackgrounds";
import SavesPage from "./pages/dashboard/SavesPage";
import VintedPowerPage from "./pages/dashboard/VintedPowerPage";
import VintedPowerResultsPage from "./pages/dashboard/VintedPowerResultsPage";
import QuickPostPage from "./pages/dashboard/QuickPostPage";
import SavesFolderPage from "./pages/dashboard/SavesFolderPage";
import ExtensionInstallPage from "./pages/dashboard/ExtensionInstallPage";
import ExtensionAccountsPage from "./pages/dashboard/ExtensionAccountsPage";
import ExtensionHelpPage from "./pages/dashboard/ExtensionHelpPage";
import ImportQueuePage from "./pages/dashboard/ImportQueuePage";
import PilotAutoLanding from "./pages/dashboard/PilotAutoLanding";
import PilotAutoNew from "./pages/dashboard/PilotAutoNew";
import PilotAutoRun from "./pages/dashboard/PilotAutoRun";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";

import Pricing from "./pages/dashboard/Pricing";
import CreditsSuccess from "./pages/dashboard/CreditsSuccess";
import CatalogProductsPage from "./pages/dashboard/CatalogProductsPage";
import CatalogProductDetailPage from "./pages/dashboard/CatalogProductDetailPage";
import ComptaPage from "./pages/dashboard/ComptaPage";
import VintedListingsPage from "./pages/dashboard/VintedListingsPage";

import MesStudios from "./pages/dashboard/MesStudios";
import FAQ from "./pages/FAQ";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";
import ResetPassword from "./pages/ResetPassword";
import ConfirmDeleteAccount from "./pages/ConfirmDeleteAccount";
import Contact from "./pages/Contact";
import OurEvolution from "./pages/OurEvolution";
import AcceptInvite from "./pages/AcceptInvite";
import TeamPage from "./pages/dashboard/TeamPage";
import ProductivityPage from "./pages/dashboard/ProductivityPage";
import LeaderboardPage from "./pages/dashboard/LeaderboardPage";
import ConvertAvatarsPage from "./pages/dashboard/ConvertAvatarsPage";



const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Garde les données fraîches 2 min → pas de refetch/loader à chaque
      // changement de page dans la sidebar.
      staleTime: 2 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      retry: 1,
    },
  },
});

const CursorWrapper = () => {
  const { pathname } = useLocation();
  if (pathname.startsWith("/dashboard")) return null;
  return <GoldenCursor />;
};

// SPA-level "301": preserves search + hash and uses replace so the old URL
// is not kept in history.
const RedirectTo = ({ to }: { to: string }) => {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
};

function App() {
  return (
    <React.Fragment>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <TooltipProvider>
            <AuthProvider>
              <CursorWrapper />
              <SystemBanner />
              <Toaster />
              <Sonner />
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/conditions-utilisation" element={<TermsOfService />} />
                <Route path="/confidentialite" element={<PrivacyPolicy />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/confirm-delete-account" element={<ConfirmDeleteAccount />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/notre-evolution" element={<OurEvolution />} />
                <Route path="/notre-histoire" element={<RedirectTo to="/notre-evolution" />} />
                <Route path="/invite" element={<AcceptInvite />} />

                {/* ===================== Dashboard root =====================
                    All /dashboard/* routes share a single OrgProvider instance
                    so that org/profile state survives navigation between pages.
                    Without this, each page mounts its own DashboardLayout (and
                    OrgProvider), which caused the sidebar to re-init on every
                    click — leading to "Mon dressing" flicker and brief mode
                    flashes for invited creators. */}
                <Route
                  element={
                    <OrgProvider>
                      <PrivateModeProvider>
                        <Outlet />
                      </PrivateModeProvider>
                    </OrgProvider>
                  }
                >
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/dashboard/productivity" element={<ProductivityPage />} />
                  <Route path="/dashboard/productivity/leaderboard" element={<LeaderboardPage />} />


                  {/* ===================== Vinted Power category ===================== */}
                  <Route path="/dashboard/vinted-power/avatars" element={<AvatarPage />} />
                  <Route path="/dashboard/vinted-power/backgrounds" element={<MyBackgroundsPage />} />
                  <Route path="/dashboard/vinted-power/create" element={<VintedPowerPage />} />
                  <Route path="/dashboard/vinted-power/quick-post" element={<QuickPostPage />} />
                  <Route path="/dashboard/vinted-power/import-queue" element={<ImportQueuePage />} />

                  {/* ===================== Pilote Auto ===================== */}
                  <Route path="/dashboard/vinted-power/pilot-auto" element={<PilotAutoLanding />} />
                  <Route path="/dashboard/vinted-power/pilot-auto/new" element={<PilotAutoNew />} />
                  <Route path="/dashboard/vinted-power/pilot-auto/run/active" element={<PilotAutoRun />} />
                  <Route path="/dashboard/vinted-power/pilot-auto/run/:campaignId" element={<PilotAutoRun />} />

                  {/* Avatar sub-routes (kept under their original paths so existing logic keeps working) */}
                  <Route path="/dashboard/avatar/create" element={<AvatarCreatePage />} />
                  <Route path="/dashboard/avatar/my-avatars" element={<AvatarMyAvatarsPage />} />
                  <Route path="/dashboard/avatar/try-on/:avatarId" element={<AvatarTryOnPage />} />
                  <Route path="/dashboard/avatar/my-avatars/:avatarId/history" element={<AvatarTryOnHistoryPage />} />

                  {/* Vinted Power session results (kept) */}
                  <Route path="/dashboard/vinted-power/:sessionId" element={<VintedPowerResultsPage />} />

                  {/* ===================== AI Tools category ===================== */}
                  <Route path="/dashboard/ai-tools/generate-image" element={<ImageGeneration />} />
                  <Route path="/dashboard/ai-tools/describe-photo" element={<CreateListing />} />
                  <Route path="/dashboard/ai-tools/studios" element={<MesStudios />} />

                  {/* ===================== Chrome Extension category ===================== */}
                  <Route path="/dashboard/chrome-extension" element={<RedirectTo to="/dashboard/chrome-extension/install" />} />
                  <Route path="/dashboard/chrome-extension/install" element={<ExtensionInstallPage />} />
                  <Route path="/dashboard/chrome-extension/accounts" element={<ExtensionAccountsPage />} />
                  <Route path="/dashboard/chrome-extension/help" element={<ExtensionHelpPage />} />

                  {/* ===================== Other dashboard pages ===================== */}
                  <Route path="/dashboard/admin" element={<AdminPanel />} />
                  <Route path="/dashboard/history" element={<History />} />
                  <Route path="/dashboard/settings" element={<Settings />} />
                  <Route path="/dashboard/help" element={<Help />} />
                  <Route path="/dashboard/ideas" element={<Ideas />} />
                  <Route path="/dashboard/pricing" element={<Pricing />} />
                  <Route path="/dashboard/credits/success" element={<CreditsSuccess />} />
                  <Route path="/dashboard/products" element={<CatalogProductsPage />} />
                  <Route path="/dashboard/products/:productId" element={<CatalogProductDetailPage />} />
                  <Route path="/dashboard/compta" element={<ComptaPage />} />
                  <Route path="/dashboard/vinted" element={<VintedListingsPage />} />
                  <Route path="/dashboard/blog" element={<BlogAdmin />} />
                  <Route path="/dashboard/team" element={<TeamPage />} />
                  <Route path="/admin/storage/convert-avatars" element={<ConvertAvatarsPage />} />


                  {/* Saves folder (kept reachable for now; sidebar entry removed) */}
                  <Route path="/dashboard/saves/:folderId" element={<SavesFolderPage />} />

                  {/* ===================== Legacy redirects (SPA "301") ===================== */}
                  <Route path="/dashboard/avatar" element={<RedirectTo to="/dashboard/vinted-power/avatars" />} />
                  <Route path="/dashboard/vinted-power" element={<RedirectTo to="/dashboard/vinted-power/create" />} />
                  <Route path="/dashboard/quick-post" element={<RedirectTo to="/dashboard/vinted-power/quick-post" />} />
                  <Route path="/dashboard/saves" element={<RedirectTo to="/dashboard/vinted-power/import-queue" />} />
                  <Route path="/dashboard/saved" element={<RedirectTo to="/dashboard/vinted-power/import-queue" />} />

                  <Route path="/dashboard/image-generation" element={<RedirectTo to="/dashboard/ai-tools/generate-image" />} />
                  <Route path="/dashboard/generate-image" element={<RedirectTo to="/dashboard/ai-tools/generate-image" />} />
                  <Route path="/dashboard/create" element={<RedirectTo to="/dashboard/ai-tools/describe-photo" />} />
                  <Route path="/dashboard/create-listing" element={<RedirectTo to="/dashboard/ai-tools/describe-photo" />} />
                  <Route path="/dashboard/mes-studios" element={<RedirectTo to="/dashboard/ai-tools/studios" />} />
                  <Route path="/dashboard/brand-studio" element={<RedirectTo to="/dashboard/ai-tools/studios" />} />
                  <Route path="/dashboard/studios" element={<RedirectTo to="/dashboard/ai-tools/studios" />} />

                  <Route path="/dashboard/extension" element={<RedirectTo to="/dashboard/chrome-extension/install" />} />
                  <Route path="/dashboard/extension-chrome" element={<RedirectTo to="/dashboard/chrome-extension/install" />} />
                </Route>

                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AuthProvider>
          </TooltipProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </React.Fragment>
  );
}

export default App;
