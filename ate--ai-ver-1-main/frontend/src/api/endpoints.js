/**
 * Typed endpoint functions — each returns the full API response.
 * All functions use the shared axios instance from ./index.js
 */
import api from './index'

export const fetchSummary             = ()               => api.get('/summary').then(r => r.data)
export const fetchSPFChains           = ()               => api.get('/spf/chains').then(r => r.data)
export const fetchSPFFlops            = ()               => api.get('/spf/flops').then(r => r.data)
export const fetchSPFFailures         = ()               => api.get('/spf/failures').then(r => r.data)
export const fetchSTILVectors         = (limit, offset)  => api.get('/stil/vectors', { params: { limit, offset } }).then(r => r.data)
export const fetchSTILChannels        = ()               => api.get('/stil/channels').then(r => r.data)
export const fetchSTILFailures        = ()               => api.get('/stil/failures').then(r => r.data)
export const fetchSTILAIPatterns      = ()               => api.get('/stil/ai-patterns').then(r => r.data)
export const fetchWGLVectors          = (limit, offset)  => api.get('/wgl/vectors', { params: { limit, offset } }).then(r => r.data)
export const fetchWGLAIPatterns       = ()               => api.get('/wgl/ai-patterns').then(r => r.data)
export const fetchAIEnrichedFailures  = (limit, offset)  => api.get('/ai/enriched-failures', { params: { limit, offset } }).then(r => r.data)
export const fetchAIModelSummary      = ()               => api.get('/ai/model-summary').then(r => r.data)
export const fetchAIRecommSame        = ()               => api.get('/ai/recommendations/same').then(r => r.data)
export const fetchAIRecommCross       = ()               => api.get('/ai/recommendations/cross').then(r => r.data)
export const fetchFinalRecommendations= ()               => api.get('/ai/final-recommendations').then(r => r.data)
export const fetchInputFiles          = ()               => api.get('/input-files').then(r => r.data)
export const fetchParserCapabilities  = ()               => api.get('/parser-capabilities').then(r => r.data)
export const fetchDatasets            = ()               => api.get('/datasets').then(r => r.data)
export const fetchRawDataset          = (key, limit, offset) => api.get(`/raw/${key}`, { params: { limit, offset } }).then(r => r.data)
export const fetchHealth              = ()               => api.get('/health').then(r => r.data)

// ─── Intelligence Endpoints ──────────────────────────────────────────────────
export const fetchIntelligenceOverview    = () => api.get('/intelligence/overview').then(r => r.data)
export const fetchChainPrediction         = () => api.get('/intelligence/chain-prediction').then(r => r.data)
export const fetchAlgorithmRecommendation = () => api.get('/intelligence/algorithm').then(r => r.data)
export const fetchBusinessImpact          = () => api.get('/intelligence/business-impact').then(r => r.data)
export const fetchChainHealth             = () => api.get('/intelligence/chain-health').then(r => r.data)
export const uploadFile = (formData) =>
  api.post('/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data)

// ─── Pattern Analysis Endpoints ────────────────────────────────────────────────
export const fetchPatternOverview      = ()     => api.get('/patterns/overview').then(r => r.data)
export const fetchPatternCategories    = ()     => api.get('/patterns/categories').then(r => r.data)
export const fetchPatternCostAnalysis  = ()     => api.get('/patterns/cost-analysis').then(r => r.data)
export const fetchPatternChainMapping  = ()     => api.get('/patterns/chain-mapping').then(r => r.data)
export const fetchPatternFailureAnalysis = ()   => api.get('/patterns/failure-analysis').then(r => r.data)
export const fetchPatternRecommendations = ()   => api.get('/patterns/recommendations').then(r => r.data)
export const fetchPatternCompression   = ()     => api.get('/patterns/compression').then(r => r.data)
export const runPatternOptimization = (params) =>
  api.post('/patterns/optimize', null, { params }).then(r => r.data)
