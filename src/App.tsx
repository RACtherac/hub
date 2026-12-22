import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";

import Portfolio from "./pages/portfolio";
import PageLoading from "./pages/page-loading";

// Every page but the home page is downloaded only when it's opened,
// so the first visit doesn't load three.js, jsPDF and every tool at once.
const PokemonTCGTool = lazy(() => import("./pages/pokemonTCGTool"));
const ArmyBuilder = lazy(() => import("./pages/army-builder"));
const PaintTracker = lazy(() => import("./pages/paint-tracker"));
const PaintInventory = lazy(() => import("./pages/paint-inventory"));
const TodoApp = lazy(() => import("./pages/todo-app"));
const PixelArt = lazy(() => import("./pages/pixel-art"));
const TacticsGame = lazy(() => import("./pages/tactics-game"));
const GamePortfolio = lazy(() => import("./pages/game-portfolio"));
const PasswordStrength = lazy(() => import("./pages/password-strength"));
const RateLimiter = lazy(() => import("./pages/rate-limiter"));
const Magazine = lazy(() => import("./pages/magazine"));
const ProjectTree = lazy(() => import("./pages/project-tree"));
const FunctionReference = lazy(() => import("./pages/function-reference"));
const FamilyTree = lazy(() => import("./pages/FamilyTree"));
const WarhammerToolkit = lazy(() => import("./pages/warhammer-toolkit"));
const RoleplayingSheets = lazy(() => import("./pages/roleplaying-sheets"));
const DmScreen = lazy(() => import("./pages/dm-screen"));
const Campaigns = lazy(() => import("./pages/campaigns"));
const WorldBuilder = lazy(() => import("./pages/world-builder"));
const Tools = lazy(() => import("./pages/tools"));
const Mekfarmers = lazy(() => import("./pages/mekfarmers"));
// Town Builder is hidden for now; its code stays in src/pages/town-builder.tsx. Uncomment this and its route to bring it back.
// const TownBuilder = lazy(() => import("./pages/town-builder"));
const NotFound = lazy(() => import("./pages/not-found"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/pokemon-tcg-tool" element={<PokemonTCGTool />} />
          <Route path="/warhammer-army-builder" element={<ArmyBuilder />} />
          <Route path="/paint-tracker" element={<PaintTracker />} />
          <Route path="/paint-inventory" element={<PaintInventory />} />
          <Route path="/todo-app" element={<TodoApp />} />
          <Route path="/pixel-art" element={<PixelArt />} />
          <Route path="/tactics-game" element={<TacticsGame />} />
          <Route path="/game-portfolio" element={<GamePortfolio />} />
          <Route path="/password-strength" element={<PasswordStrength />} />
          <Route path="/rate-limiter" element={<RateLimiter />} />
          <Route path="/blog" element={<Magazine />} />
          {/* The old dice tester now lives in the Warhammer Toolkit. */}
          <Route path="/dice-balance-tester" element={<Navigate to="/warhammer-toolkit?tab=dice" replace />} />
          <Route path="/project-tree" element={<ProjectTree />} />
          <Route path="/family-tree" element={<FamilyTree />} />
          {/* Old address, kept so saved links and bookmarks still work. */}
          <Route path="/Familytree" element={<Navigate to="/family-tree" replace />} />
          <Route path="/warhammer-toolkit" element={<WarhammerToolkit />} />
          <Route path="/function-reference" element={<FunctionReference />} />
          <Route path="/roleplaying-sheets" element={<RoleplayingSheets />} />
          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/dm-screen" element={<DmScreen />} />
          <Route path="/world-builder" element={<WorldBuilder />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/mekfarmers" element={<Mekfarmers />} />
          {/* <Route path="/town-builder" element={<TownBuilder />} /> */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
