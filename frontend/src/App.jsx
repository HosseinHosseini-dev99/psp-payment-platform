import {
  LayoutDashboard,
  Store,
  Monitor,
  ReceiptText,
  Settings,
  Search,
  Bell,
  Activity
} from 'lucide-react'

import {
  NavLink,
  Routes,
  Route,
  useLocation
} from 'react-router-dom'
import TransactionPage from './pages/TransactionPage.jsx'
import TerminalPage from './pages/TerminalPage.jsx'
import MerchantPage from './pages/MerchantPage.jsx'
import OverviewPage from './pages/OverviewPage.jsx'

import './App.css'


// Sidebar navigation items
const navigationItems = [
  { label: 'Overview', path: '/', icon: LayoutDashboard },
  { label: 'Merchants', path: '/merchants', icon: Store },
  { label: 'Terminals', path: '/terminals', icon: Monitor },
  { label: 'Transactions', path: '/transactions', icon: ReceiptText }
]


// Temporary page component
function PlaceholderPage({ title, description }) {

  return (

      <div className="dashboard-content">

        <section className="page-heading">

          <div>
                    <span className="eyebrow">
                        PAYMENT OPERATIONS
                    </span>

            <h1>{title}</h1>

            <p>{description}</p>
          </div>

          <div className="demo-badge">
            <span></span>
            DEMO ENVIRONMENT
          </div>

        </section>


        <section className="activity-card">

          <div className="empty-state">

            <div className="empty-icon">
              <Activity size={28} />
            </div>

            <h3>{title} page is ready</h3>

            <p>
              This page will be connected
              to the PSP backend.
            </p>

          </div>

        </section>

      </div>
  )
}


// Main Application
function App() {

  const location = useLocation()

  const pageNames = {
    '/': 'Overview',
    '/merchants': 'Merchants',
    '/terminals': 'Terminals',
    '/transactions': 'Transactions'
  }

  const currentPage = pageNames[location.pathname] || 'Not Found'


  return (

      <div className="app-shell">


        {/* Sidebar */}

        <aside className="sidebar">

          <div className="brand">

            <div className="brand-logo">
              P
            </div>

            <div className="brand-info">
              <strong>PSP Platform</strong>
              <span>PAYMENT OPERATIONS</span>
            </div>

          </div>


          <div className="sidebar-label">
            WORKSPACE
          </div>


          <nav className="sidebar-nav">

            {navigationItems.map((item) => {

              const Icon = item.icon

              return (

                  <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                          `nav-item ${isActive ? 'active' : ''}`
                      }
                      key={item.path}
                  >

                    <Icon size={19} />

                    <span>{item.label}</span>

                  </NavLink>

              )
            })}

          </nav>


          <div className="sidebar-bottom">

            <div className="environment-card">

              <div className="environment-icon">
                <Activity size={18} />
              </div>

              <div>
                <strong>Demo Environment</strong>
                <span>Backend integration in progress</span>
              </div>

            </div>


            <div className="profile">

              <div className="avatar">
                HH
              </div>

              <div className="profile-info">
                <strong>Administrator</strong>
                <span>System Operator</span>
              </div>

              <Settings size={18} />

            </div>

          </div>

        </aside>


        {/* Main Content */}

        <main className="main-content">


          {/* Header */}

          <header className="topbar">

            <div className="breadcrumb">
              <span>Workspace</span>
              <span>/</span>
              <strong>{currentPage}</strong>
            </div>


            <div className="topbar-right">

              <div className="topbar-icon">
                <Search size={19} />
              </div>

              <div className="topbar-icon">
                <Bell size={19} />
              </div>

              <div className="topbar-divider"></div>

              <div className="avatar small">
                HH
              </div>

            </div>

          </header>


          {/* Page Routing */}

          <Routes>

            <Route
                path="/"
                element={<OverviewPage />}
            />

            <Route
                path="/merchants"
                element={<MerchantPage />}
            />

            <Route
                path="/terminals"
                element={<TerminalPage />}
            />

            <Route
                path="/transactions"
                element={<TransactionPage />}
            />

            <Route
                path="*"
                element={
                  <PlaceholderPage
                      title="Page Not Found"
                      description="The requested page does not exist."
                  />
                }
            />

          </Routes>

        </main>

      </div>

  )
}

export default App