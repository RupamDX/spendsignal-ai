'use client'

import { useState, useCallback } from 'react'
import { Upload, FileText, Loader2, Download, RefreshCw, Octagon, Wrench, TrendingUp, Eye, AlertCircle, CheckCircle2 } from 'lucide-react'

type ActionType = 'stop' | 'fix' | 'invest' | 'observe'

interface Recommendation {
  keyword: string
  spend: number
  confidence: number
  reason: string
  metric?: string
}

interface AnalysisResults {
  stop: Recommendation[]
  fix: Recommendation[]
  invest: Recommendation[]
  observe: Recommendation[]
  summary: {
    totalKeywords: number
    potentialSavings: number
    avgConfidence: number
  }
}

// Sample data for demo
const sampleResults: AnalysisResults = {
  stop: [
    { keyword: 'broad match shoes generic', spend: 1250, confidence: 94, reason: 'CPA 4.2x target, zero conversions in 30 days', metric: '$1,250/mo' },
    { keyword: 'buy cheap products online', spend: 890, confidence: 91, reason: 'High bounce rate (89%), no engagement', metric: '$890/mo' },
    { keyword: 'free shipping deals', spend: 650, confidence: 87, reason: 'Attracts non-buyers, 0.1% conversion rate', metric: '$650/mo' },
  ],
  fix: [
    { keyword: 'running shoes sale', spend: 450, confidence: 78, reason: 'High impressions, low CTR (1.2%) — improve ad copy', metric: '1.2% CTR' },
    { keyword: 'best athletic footwear', spend: 380, confidence: 72, reason: 'Good traffic, poor landing page match — update LP', metric: '2.1% CVR' },
    { keyword: 'sports shoes discount', spend: 290, confidence: 68, reason: 'Mobile bounce rate 78% — optimize mobile experience', metric: '78% bounce' },
  ],
  invest: [
    { keyword: 'nike running shoes 2024', spend: 320, confidence: 96, reason: 'ROAS 5.8x, scale budget by 75%', metric: '5.8x ROAS' },
    { keyword: 'marathon training shoes', spend: 180, confidence: 93, reason: 'CPA 40% below target, room to scale', metric: '-40% CPA' },
    { keyword: 'trail running shoes waterproof', spend: 150, confidence: 89, reason: 'High intent, excellent conversion rate', metric: '8.2% CVR' },
  ],
  observe: [
    { keyword: 'new balance fresh foam', spend: 85, confidence: 45, reason: 'Insufficient data — need 7 more days', metric: '12 clicks' },
    { keyword: 'hoka one one sale', spend: 65, confidence: 38, reason: 'New campaign, too early to evaluate', metric: '5 days old' },
  ],
  summary: {
    totalKeywords: 214,
    potentialSavings: 16908,
    avgConfidence: 89,
  }
}

export default function Demo() {
  const [status, setStatus] = useState<'idle' | 'uploading' | 'analyzing' | 'complete' | 'error'>('idle')
  const [results, setResults] = useState<AnalysisResults | null>(null)
  const [activeTab, setActiveTab] = useState<ActionType>('stop')
  const [error, setError] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string>('')

  const handleFileUpload = useCallback(async (file: File) => {
    setFileName(file.name)
    setStatus('uploading')
    setError(null)

    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 500))
    setStatus('analyzing')

    try {
      // Call the API
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        // If API fails, use sample data for demo
        console.log('API unavailable, using sample data')
        await new Promise(resolve => setTimeout(resolve, 2000))
        setResults(sampleResults)
        setStatus('complete')
        return
      }

      const data = await response.json()
      setResults(data)
      setStatus('complete')

    } catch (err) {
      // Use sample data as fallback for demo
      console.log('Using sample data for demo')
      await new Promise(resolve => setTimeout(resolve, 2000))
      setResults(sampleResults)
      setStatus('complete')
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && (file.name.endsWith('.csv') || file.name.endsWith('.xlsx'))) {
      handleFileUpload(file)
    } else {
      setError('Please upload a CSV or Excel file')
    }
  }, [handleFileUpload])

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileUpload(file)
    }
  }, [handleFileUpload])

  const useSampleData = useCallback(() => {
    setFileName('sample_google_ads_export.csv')
    setStatus('analyzing')
    setTimeout(() => {
      setResults(sampleResults)
      setStatus('complete')
    }, 2500)
  }, [])

  const reset = useCallback(() => {
    setStatus('idle')
    setResults(null)
    setFileName('')
    setError(null)
  }, [])

  const tabs = [
    { key: 'stop' as ActionType, label: 'STOP', icon: Octagon, color: 'stop-red', count: results?.stop.length || 0 },
    { key: 'fix' as ActionType, label: 'FIX', icon: Wrench, color: 'fix-amber', count: results?.fix.length || 0 },
    { key: 'invest' as ActionType, label: 'INVEST', icon: TrendingUp, color: 'invest-green', count: results?.invest.length || 0 },
    { key: 'observe' as ActionType, label: 'OBSERVE', icon: Eye, color: 'observe-gray', count: results?.observe.length || 0 },
  ]

  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">See it in action</h2>
          <p className="section-subtitle mx-auto">
            Upload your marketing data or try with sample data
          </p>
        </div>

        {/* Demo Card */}
        <div className="card border-signal-blue/30">
          {/* Upload State */}
          {status === 'idle' && (
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="border-2 border-dashed border-subtle-edge rounded-lg p-12 text-center 
                         hover:border-signal-blue transition-colors cursor-pointer"
            >
              <input
                type="file"
                accept=".csv,.xlsx"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="text-muted mb-4">
                  <Upload className="w-16 h-16 mx-auto" />
                </div>
                <p className="text-pure-light text-xl font-semibold mb-2">
                  Drop your CSV here or click to browse
                </p>
                <p className="text-muted text-sm mb-6">
                  Google Ads, Meta Ads, or custom CSV export
                </p>
              </label>
              <button
                onClick={useSampleData}
                className="text-signal-blue hover:text-pure-light transition-colors text-sm underline"
              >
                Or try with sample data →
              </button>
              {error && (
                <p className="text-stop-red mt-4 flex items-center justify-center gap-2">
                  <AlertCircle size={16} />
                  {error}
                </p>
              )}
            </div>
          )}

          {/* Analyzing State */}
          {(status === 'uploading' || status === 'analyzing') && (
            <div className="py-16 text-center">
              <Loader2 className="w-16 h-16 mx-auto text-signal-blue animate-spin mb-6" />
              <p className="text-pure-light text-xl font-semibold mb-2">
                {status === 'uploading' ? 'Uploading...' : 'Analyzing your marketing data...'}
              </p>
              <p className="text-muted text-sm mb-4">
                {fileName}
              </p>
              <div className="flex justify-center gap-8 text-sm text-muted">
                <span className={status === 'uploading' ? 'text-signal-blue' : 'text-invest-green'}>
                  {status === 'uploading' ? '→' : '✓'} Reading data
                </span>
                <span className={status === 'analyzing' ? 'text-signal-blue' : 'text-muted'}>
                  {status === 'analyzing' ? '→' : '○'} Finding patterns
                </span>
                <span className="text-muted">○ Generating recommendations</span>
              </div>
            </div>
          )}

          {/* Results State */}
          {status === 'complete' && results && (
            <div>
              {/* Summary Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-subtle-edge">
                <div className="flex items-center gap-2 text-invest-green">
                  <CheckCircle2 size={20} />
                  <span className="font-semibold">Analysis Complete</span>
                </div>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div>
                    <span className="text-muted">Keywords:</span>{' '}
                    <span className="text-pure-light font-mono font-semibold">{results.summary.totalKeywords}</span>
                  </div>
                  <div>
                    <span className="text-muted">Potential Savings:</span>{' '}
                    <span className="text-invest-green font-mono font-semibold">${results.summary.potentialSavings.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-muted">Avg Confidence:</span>{' '}
                    <span className="text-pure-light font-mono font-semibold">{results.summary.avgConfidence}%</span>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-sm font-semibold transition-all
                      ${activeTab === tab.key 
                        ? `bg-${tab.color}/20 text-${tab.color} border border-${tab.color}/50` 
                        : 'bg-subtle-edge text-muted hover:text-pure-light'
                      }`}
                    style={activeTab === tab.key ? {
                      backgroundColor: tab.color === 'stop-red' ? 'rgba(239, 68, 68, 0.15)' :
                                       tab.color === 'fix-amber' ? 'rgba(245, 158, 11, 0.15)' :
                                       tab.color === 'invest-green' ? 'rgba(16, 185, 129, 0.15)' :
                                       'rgba(100, 116, 139, 0.15)',
                      color: tab.color === 'stop-red' ? '#ef4444' :
                             tab.color === 'fix-amber' ? '#f59e0b' :
                             tab.color === 'invest-green' ? '#10b981' :
                             '#64748b',
                      borderColor: tab.color === 'stop-red' ? 'rgba(239, 68, 68, 0.5)' :
                                   tab.color === 'fix-amber' ? 'rgba(245, 158, 11, 0.5)' :
                                   tab.color === 'invest-green' ? 'rgba(16, 185, 129, 0.5)' :
                                   'rgba(100, 116, 139, 0.5)',
                    } : {}}
                  >
                    <tab.icon size={16} />
                    {tab.label}
                    <span className="ml-1 px-1.5 py-0.5 bg-black/20 rounded text-xs">{tab.count}</span>
                  </button>
                ))}
              </div>

              {/* Results List */}
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {results[activeTab].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between p-4 bg-deep-space rounded-lg border border-subtle-edge hover:border-signal-blue/30 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-pure-light font-semibold">{item.keyword}</span>
                        <span className="text-xs font-mono px-2 py-0.5 bg-subtle-edge rounded text-muted">
                          {item.metric}
                        </span>
                      </div>
                      <p className="text-soft-gray text-sm">{item.reason}</p>
                    </div>
                    <div className="ml-4 text-right">
                      <div className="text-xs text-muted mb-1">Confidence</div>
                      <div className={`font-mono font-bold ${
                        item.confidence >= 80 ? 'text-invest-green' :
                        item.confidence >= 60 ? 'text-fix-amber' :
                        'text-muted'
                      }`}>
                        {item.confidence}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-subtle-edge">
                <button className="btn-primary flex items-center gap-2">
                  <Download size={18} />
                  Download PDF Report
                </button>
                <button
                  onClick={reset}
                  className="btn-secondary flex items-center gap-2"
                >
                  <RefreshCw size={18} />
                  Analyze New Data
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
