
import { lazy, Suspense, useEffect, useState } from 'react'

import Sidebar from './components/Sidebar'
import Header from './components/Header'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const TicketAnalysis = lazy(() => import('./pages/TicketAnalysis'))
const History = lazy(() => import('./pages/History'))
const Analytics = lazy(() => import('./pages/Analytics'))

const loadHistory = () => {
  try {
    const savedHistory = localStorage.getItem('supportiq_history')

    if (!savedHistory) return []

    const parsedHistory = JSON.parse(savedHistory)

    return Array.isArray(parsedHistory) ? parsedHistory : []
  } catch (error) {
    console.error('Unable to load ticket history:', error)
    return []
  }
}

function PageLoader() {
  return (
    <div className="flex min-h-[400px] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
        <p className="text-sm font-medium text-slate-500">
          Loading SupportIQ...
        </p>
      </div>
    </div>
  )
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [history, setHistory] = useState(loadHistory)

  useEffect(() => {
    try {
      localStorage.setItem(
        'supportiq_history',
        JSON.stringify(history)
      )
    } catch (error) {
      console.error('Unable to save ticket history:', error)
    }
  }, [history])

  const handlePrediction = (prediction) => {
    setHistory((previousHistory) => [
      {
        ...prediction,
        id: Date.now(),
      },
      ...previousHistory,
    ])
  }

  const renderPage = () => {
    switch (activePage) {
      case 'analysis':
        return (
          <TicketAnalysis onPrediction={handlePrediction} />
        )

      case 'history':
        return <History history={history} />

      case 'analytics':
        return <Analytics history={history} />

      case 'dashboard':
      default:
        return (
          <Dashboard
            history={history}
            setActivePage={setActivePage}
          />
        )
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="min-w-0 flex-1">
        <Header activePage={activePage} />

        <main className="p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-[1600px]">
            <Suspense fallback={<PageLoader />}>
              {renderPage()}
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  )
}
