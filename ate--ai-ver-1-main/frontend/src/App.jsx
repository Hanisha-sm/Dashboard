/**
 * App.jsx — Root component with all routes.
 * New routes: Overview, WaferAnalysis, ChainAnalysis, PredictionEngine,
 * Optimization (redirects to recommendations), AlgorithmAdvisor, Upload.
 * All existing pages preserved at their original paths.
 */
import { useState, Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AppShell from './components/Layout/AppShell'
import AIInsightsPanel, { AIInsightsTrigger } from './components/AIInsightsPanel'

// ─── Lazy-load all pages ──────────────────────────────────────────────────────
// New pages
const Overview             = lazy(() => import('./pages/Overview'))
const WaferAnalysisPage    = lazy(() => import('./pages/WaferAnalysisPage'))
const ChainAnalysisPage    = lazy(() => import('./pages/ChainAnalysisPage'))
const PredictionEngine     = lazy(() => import('./pages/PredictionEngine'))
const AlgorithmAdvisor     = lazy(() => import('./pages/AlgorithmAdvisor'))
const PatternAnalysis     = lazy(() => import('./pages/PatternAnalysis'))
const UploadModule         = lazy(() => import('./pages/UploadModule'))

// Existing pages (preserved)
const ExecutiveSummary      = lazy(() => import('./pages/ExecutiveSummary'))
const SPFStructure          = lazy(() => import('./pages/SPFStructure'))
const STILAnalysis          = lazy(() => import('./pages/STILAnalysis'))
const WGLAnalysis           = lazy(() => import('./pages/WGLAnalysis'))
const FailureLocalization   = lazy(() => import('./pages/FailureLocalization'))
const AIAnomalyIntelligence = lazy(() => import('./pages/AIAnomalyIntelligence'))
const PrivacyLearning       = lazy(() => import('./pages/PrivacyLearning'))
const OptimizedRecommendation = lazy(() => import('./pages/OptimizedRecommendation'))
const RawDataExplorer       = lazy(() => import('./pages/RawDataExplorer'))

/** Page transition wrapper */
function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  )
}

/** Suspense fallback — shimmer skeleton */
function PageLoader() {
  return (
    <div className="px-6 py-5 flex flex-col gap-4">
      <div className="card-premium p-5">
        <div className="h-4 w-1/4 rounded shimmer mb-3" />
        <div className="h-6 w-1/2 rounded shimmer mb-5" />
        <div className="grid grid-cols-4 gap-3">
          {[...Array(4)].map((_, j) => (
            <div key={j} className="h-20 rounded-xl shimmer" />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[...Array(3)].map((_, j) => (
          <div key={j} className="h-56 rounded-xl shimmer" />
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [insightsOpen, setInsightsOpen] = useState(false)

  return (
    <BrowserRouter>
      <AppShell>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* ─── Primary routes (new nav) ─────────────────────── */}
            <Route path="/"            element={<PageTransition><Overview /></PageTransition>} />
            <Route path="/wafer"       element={<PageTransition><WaferAnalysisPage /></PageTransition>} />
            <Route path="/chains"      element={<PageTransition><ChainAnalysisPage /></PageTransition>} />
            <Route path="/failures"    element={<PageTransition><FailureLocalization /></PageTransition>} />
            <Route path="/prediction"  element={<PageTransition><PredictionEngine /></PageTransition>} />
            <Route path="/optimization" element={<PageTransition><OptimizedRecommendation /></PageTransition>} />
            <Route path="/patterns"      element={<PageTransition><PatternAnalysis /></PageTransition>} />
            <Route path="/algorithm"   element={<PageTransition><AlgorithmAdvisor /></PageTransition>} />
            <Route path="/raw"         element={<PageTransition><RawDataExplorer /></PageTransition>} />
            <Route path="/upload"      element={<PageTransition><UploadModule /></PageTransition>} />
            <Route path="/recommendations" element={<PageTransition><OptimizedRecommendation /></PageTransition>} />
            <Route path="/settings"    element={<PageTransition><Overview /></PageTransition>} />

            {/* ─── Legacy routes (preserved for compatibility) ───── */}
            <Route path="/executive"   element={<PageTransition><ExecutiveSummary /></PageTransition>} />
            <Route path="/spf"         element={<PageTransition><SPFStructure /></PageTransition>} />
            <Route path="/stil"        element={<PageTransition><STILAnalysis /></PageTransition>} />
            <Route path="/wgl"         element={<PageTransition><WGLAnalysis /></PageTransition>} />
            <Route path="/ai-anomaly"  element={<PageTransition><AIAnomalyIntelligence /></PageTransition>} />
            <Route path="/privacy"     element={<PageTransition><PrivacyLearning /></PageTransition>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>

        {/* Floating AI Insights trigger — bottom-right */}
        <div className="fixed bottom-6 right-6 z-30">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, type: 'spring' }}
          >
            <AIInsightsTrigger onClick={() => setInsightsOpen(true)} />
          </motion.div>
        </div>

        <AIInsightsPanel open={insightsOpen} onClose={() => setInsightsOpen(false)} />
      </AppShell>
    </BrowserRouter>
  )
}
