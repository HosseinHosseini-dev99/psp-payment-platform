import {
    Store,
    Monitor,
    ReceiptText,
    ShieldCheck,
    WalletCards,
    CreditCard,
    Activity,
    Clock
} from 'lucide-react'
import { useEffect, useState } from 'react'
import api from '../services/api'
import { Database } from 'lucide-react'



// Reusable Component
function StatisticCard({ title, value, description, icon: Icon, color }) {

    return (
        <div className="stat-card">

            <div className={`stat-icon ${color}`}>
                <Icon size={21} />
            </div>

            <div className="stat-info">
                <p>{title}</p>
                <h3>{value}</h3>
                <span>{description}</span>
            </div>

        </div>
    )
}


// Dashboard Page
function OverviewPage() {
    const [dashboardData, setDashboardData] = useState({
        merchants: [],
        terminals: [],
        transactions: []
    })

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')


    useEffect(() => {

        const fetchDashboardData = async () => {

            try {

                const [
                    merchantResponse,
                    terminalResponse,
                    transactionResponse
                ] = await Promise.all([

                    api.get('/api/v1/merchants'),

                    api.get('/api/v1/terminals'),

                    api.get('/api/v1/transactions')

                ])

                setDashboardData({

                    merchants: merchantResponse.data,

                    terminals: terminalResponse.data,

                    transactions: transactionResponse.data

                })

            } catch (err) {

                console.error(err)

                setError('Unable to load dashboard data.')

            } finally {

                setLoading(false)

            }

        }

        fetchDashboardData()

    }, [])


    const statistics = [
        {
            title: 'Total Merchants',
            value: loading ? '—' : dashboardData.merchants.length,
            description: 'Registered merchants',
            icon: Store,
            color: 'blue'
        },
        {
            title: 'Active Terminals',
            value: loading ? '—' : dashboardData.terminals.filter(
                terminal => terminal.status === 'ACTIVE'
            ).length,
            description: 'Currently active terminals',
            icon: Monitor,
            color: 'purple'
        },
        {
            title: 'Total Transactions',
            value: loading ? '—' : dashboardData.transactions.length,
            description: 'Registered transactions',
            icon: ReceiptText,
            color: 'orange'
        },
        {
            title: 'Successful Payments',
            value: loading ? '—' : dashboardData.transactions.filter(
                transaction => transaction.status === 'SUCCESS'
            ).length,
            description: 'Successfully completed payments',
            icon: ShieldCheck,
            color: 'green'
        }
    ]

    const recentTransactions = [...dashboardData.transactions]
        .sort(
            (a, b) =>
                new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5)


    const formatAmount = (amount, currency) => {

        return new Intl.NumberFormat('en-US').format(amount)
            + ' ' + currency

    }


    const formatDate = (date) => {

        return new Date(date).toLocaleString('en-GB', {
            dateStyle: 'medium',
            timeStyle: 'short'
        })

    }

    return (

        <div className="dashboard-content">

            <section className="page-heading">

                <div>
                    <span className="eyebrow">
                        PAYMENT OPERATIONS
                    </span>

                    <h1>Overview</h1>

                    <p>
                        Monitor and manage your payment platform.
                    </p>
                </div>

                <div className="demo-badge">
                    <span></span>
                    DEMO ENVIRONMENT
                </div>

            </section>


            <section className="welcome-card">

                <div className="welcome-text">

                    <span>YOUR PAYMENT WORKSPACE</span>

                    <h2>Everything in one place.</h2>

                    <p>
                        Manage merchants, terminals and
                        payment transactions from one
                        centralized workspace.
                    </p>

                </div>

                <div className="welcome-visual">

                    <div className="visual-card">
                        <WalletCards size={60} />
                        <span>Payment Management</span>
                    </div>

                    <div className="visual-decoration">
                        <CreditCard size={35} />
                    </div>

                </div>

            </section>


            <section className="statistics-section">

                <div className="section-heading">

                    <div>
                        <h2>Platform Overview</h2>
                        <p>Key performance indicators</p>
                    </div>

                    <span>
                        <Database size={15} />
                        {loading
                            ? 'Loading dashboard data...'
                            : error
                                ? 'Connection failed'
                                : 'Backend data loaded'
                        }
                    </span>

                </div>


                <div className="statistics-grid">

                    {statistics.map((item) => (

                        <StatisticCard
                            key={item.title}
                            title={item.title}
                            value={item.value}
                            description={item.description}
                            icon={item.icon}
                            color={item.color}
                        />

                    ))}

                </div>

            </section>


            <section className="activity-card">

                <div className="activity-heading">

                    <div>
                        <h2>Recent Activity</h2>
                        <p>Latest payment transactions</p>
                    </div>

                    <Activity size={20} />

                </div>


                {loading ? (

                    <div className="table-message">
                        Loading recent activity...
                    </div>

                ) : error ? (

                    <div className="table-message error-message">
                        Unable to load recent activity.
                    </div>

                ) : recentTransactions.length === 0 ? (

                    <div className="empty-state">

                        <div className="empty-icon">
                            <Activity size={28} />
                        </div>

                        <h3>No activity to display</h3>

                        <p>
                            Payment transactions will appear here.
                        </p>

                    </div>

                ) : (

                    <div className="recent-transactions-list">

                        {recentTransactions.map((transaction) => (

                            <div
                                className="recent-transaction-row"
                                key={transaction.id}
                            >

                                <div className="recent-transaction-icon">
                                    <ReceiptText size={19} />
                                </div>


                                <div className="recent-transaction-info">

                                    <strong>
                                        {transaction.merchantOrderId}
                                    </strong>

                                    <span>
                            {transaction.referenceNumber}
                        </span>

                                    <small>
                                        <Clock size={12} />
                                        {formatDate(transaction.createdAt)}
                                    </small>

                                </div>


                                <div className="recent-transaction-right">

                                    <strong>
                                        {formatAmount(
                                            transaction.amount,
                                            transaction.currency
                                        )}
                                    </strong>

                                    <span className={`status-badge ${transaction.status.toLowerCase()}`}>
                            {transaction.status}
                        </span>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </section>

        </div>

    )
}

export default OverviewPage