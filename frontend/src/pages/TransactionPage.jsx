import { useEffect, useState } from 'react'

import {
    ReceiptText,
    RefreshCw,
    Plus,
    X
} from 'lucide-react'

import api from '../services/api'


function TransactionPage() {

    const [transactions, setTransactions] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [activeTerminals, setActiveTerminals] = useState([])
    const [terminalsLoading, setTerminalsLoading] = useState(true)
    const [terminalLoadError, setTerminalLoadError] = useState('')

    const [showForm, setShowForm] = useState(false)

    const [formData, setFormData] = useState({
        merchantOrderId: '',
        amount: '',
        currency: 'IRR',
        terminalId: '',
        idempotencyKey: ''
    })

    const [submitting, setSubmitting] = useState(false)
    const [formError, setFormError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')

    // Fetch transactions from backend
    const fetchTransactions = async () => {

        try {

            const response = await api.get('/api/v1/transactions')

            setTransactions(response.data)

        } catch (err) {

            console.error(err)

            setError('Unable to load transactions.')

        } finally {

            setLoading(false)

        }
    }


    // Fetch data when page loads
    useEffect(() => {

        let ignore = false

        // Fetch transactions
        api.get('/api/v1/transactions')

            .then(response => {

                if (!ignore) {
                    setTransactions(response.data)
                }

            })

            .catch(error => {

                if (!ignore) {
                    console.error(error)
                    setError('Unable to load transactions.')
                }

            })

            .finally(() => {

                if (!ignore) {
                    setLoading(false)
                }

            })


        // Fetch active terminals
        api.get('/api/v1/terminals')

            .then(response => {

                if (!ignore) {

                    const active = response.data.filter(
                        terminal => terminal.status === 'ACTIVE'
                    )

                    setActiveTerminals(active)

                }

            })

            .catch(error => {

                if (!ignore) {
                    console.error(error)
                    setTerminalLoadError('Unable to load active terminals.')
                }

            })

            .finally(() => {

                if (!ignore) {
                    setTerminalsLoading(false)
                }

            })


        return () => {
            ignore = true
        }

    }, [])

    const handleInputChange = (event) => {

        const { name, value } = event.target

        setFormData(current => ({
            ...current,
            [name]: value
        }))

    }

    const handleOpenForm = () => {

        setFormData({
            merchantOrderId: '',
            amount: '',
            currency: 'IRR',
            terminalId: '',
            idempotencyKey: crypto.randomUUID()
        })

        setFormError('')
        setSuccessMessage('')

        setShowForm(true)

    }

    const handleSubmit = async (event) => {

        event.preventDefault()

        setSubmitting(true)
        setFormError('')
        setSuccessMessage('')

        const selectedTerminal = activeTerminals.find(
            terminal => terminal.id === Number(formData.terminalId)
        )

        if (!selectedTerminal) {

            setFormError('Please select an active terminal.')
            setSubmitting(false)
            return

        }

        try {

            const requestData = {
                merchantOrderId: formData.merchantOrderId,
                amount: Number(formData.amount),
                currency: formData.currency,
                merchantId: selectedTerminal.merchantId,
                terminalId: selectedTerminal.id,
                idempotencyKey: formData.idempotencyKey
            }

            const response = await api.post(
                '/api/v1/transactions',
                requestData
            )

            setTransactions(current => [
                response.data,
                ...current
            ])

            setShowForm(false)

            setSuccessMessage(
                'Payment request created successfully.'
            )

        } catch (error) {

            console.error(error)

            if (error.response?.status === 409) {

                setFormError(
                    'Payment request conflict. Check the selected terminal or request data.'
                )

            } else if (error.response?.status === 404) {

                setFormError(
                    'Selected merchant or terminal was not found.'
                )

            } else if (error.response?.status === 400) {

                setFormError(
                    'Invalid payment information.'
                )

            } else {

                setFormError(
                    'Unable to create payment request.'
                )

            }

        } finally {

            setSubmitting(false)

        }
    }


    // Format payment amount
    const formatAmount = (amount, currency) => {

        return new Intl.NumberFormat('en-US').format(amount) + ' ' + currency

    }


    // Format transaction date
    const formatDate = (date) => {

        return new Date(date).toLocaleString('en-GB', {
            dateStyle: 'medium',
            timeStyle: 'short'
        })

    }


    return (

        <div className="dashboard-content">

            {/* Page Heading */}

            <section className="page-heading">

                <div>

                    <span className="eyebrow">
                        PAYMENT OPERATIONS
                    </span>

                    <h1>Transactions</h1>

                    <p>
                        Monitor and track payment transactions.
                    </p>

                </div>

                <div className="merchant-actions">

                    <button
                        className="add-merchant-button"
                        onClick={handleOpenForm}
                    >
                        <Plus size={16} />
                        Create Payment
                    </button>

                    <button
                        className="refresh-button"
                        onClick={() => {
                            setLoading(true)
                            setError('')
                            fetchTransactions()
                        }}
                        disabled={loading}
                    >
                        <RefreshCw size={16} />
                        Refresh
                    </button>

                </div>

            </section>
            {showForm && (

                <section className="merchant-form-card">

                    <div className="form-heading">

                        <div>
                            <h2>Create Payment Request</h2>

                            <p>
                                Enter payment details and select an active terminal.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="close-form-button"
                            onClick={() => setShowForm(false)}
                        >
                            <X size={20} />
                        </button>

                    </div>


                    <form onSubmit={handleSubmit}>

                        <div className="form-grid">


                            {/* Merchant Order ID */}

                            <div className="form-group">

                                <label>Merchant Order ID</label>

                                <input
                                    type="text"
                                    name="merchantOrderId"
                                    value={formData.merchantOrderId}
                                    onChange={handleInputChange}
                                    placeholder="e.g. ORDER-1002"
                                    maxLength={100}
                                    required
                                />

                            </div>


                            {/* Amount */}

                            <div className="form-group">

                                <label>Payment Amount</label>

                                <input
                                    type="number"
                                    name="amount"
                                    value={formData.amount}
                                    onChange={handleInputChange}
                                    placeholder="Enter payment amount"
                                    min="0.01"
                                    step="0.01"
                                    required
                                />

                            </div>


                            {/* Currency */}

                            <div className="form-group">

                                <label>Currency</label>

                                <select
                                    name="currency"
                                    value={formData.currency}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="IRR">IRR - Iranian Rial</option>
                                    <option value="EUR">EUR - Euro</option>
                                    <option value="USD">USD - US Dollar</option>
                                </select>

                            </div>


                            {/* Terminal */}

                            <div className="form-group">

                                <label>Payment Terminal</label>

                                <select
                                    name="terminalId"
                                    value={formData.terminalId}
                                    onChange={handleInputChange}
                                    disabled={
                                        terminalsLoading ||
                                        activeTerminals.length === 0
                                    }
                                    required
                                >

                                    <option value="">
                                        Select an active terminal
                                    </option>

                                    {activeTerminals.map((terminal) => (

                                        <option
                                            key={terminal.id}
                                            value={terminal.id}
                                        >
                                            {terminal.terminalNumber}
                                            — Merchant #{terminal.merchantId}
                                        </option>

                                    ))}

                                </select>


                                {terminalsLoading && (

                                    <span className="field-hint">
                            Loading terminals...
                        </span>

                                )}


                                {terminalLoadError && (

                                    <span className="field-error">
                            {terminalLoadError}
                        </span>

                                )}


                                {!terminalsLoading &&
                                    !terminalLoadError &&
                                    activeTerminals.length === 0 && (

                                        <span className="field-error">
                                No active terminals available.
                            </span>

                                    )}

                            </div>


                            {/* Idempotency Key */}

                            <div className="form-group full-width">

                                <label>Idempotency Key</label>

                                <input
                                    type="text"
                                    value={formData.idempotencyKey}
                                    readOnly
                                />

                                <span className="field-hint">
                        Automatically generated unique request identifier.
                    </span>

                            </div>


                        </div>


                        {formError && (

                            <div className="form-error">
                                {formError}
                            </div>

                        )}


                        <div className="form-actions">

                            <button
                                type="button"
                                className="cancel-button"
                                onClick={() => setShowForm(false)}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="submit-button"
                                disabled={
                                    submitting ||
                                    terminalsLoading ||
                                    activeTerminals.length === 0
                                }
                            >
                                {submitting
                                    ? 'Processing...'
                                    : 'Submit Payment'
                                }
                            </button>

                        </div>

                    </form>

                </section>

            )}
            {successMessage && (

                <div className="form-success">
                    {successMessage}
                </div>

            )}

            {/* Summary */}

            <section className="merchant-summary">

                <div className="summary-icon">
                    <ReceiptText size={23} />
                </div>

                <div>

                    <span>Total Transactions</span>

                    <h2>{transactions.length}</h2>

                </div>

            </section>


            {/* Transaction Table */}

            <section className="merchant-table-card">

                <div className="table-heading">

                    <div>

                        <h2>Transaction History</h2>

                        <p>
                            All registered payment transactions
                        </p>

                    </div>

                </div>


                {loading ? (

                    <div className="table-message">
                        Loading transactions...
                    </div>

                ) : error ? (

                    <div className="table-message error-message">
                        {error}
                    </div>

                ) : transactions.length === 0 ? (

                    <div className="table-message">
                        No transactions found.
                    </div>

                ) : (

                    <div className="table-wrapper">

                        <table className="merchant-table">

                            <thead>

                            <tr>
                                <th>ID</th>
                                <th>Reference Number</th>
                                <th>Order ID</th>
                                <th>Amount</th>
                                <th>Merchant</th>
                                <th>Terminal</th>
                                <th>Status</th>
                                <th>Created At</th>
                            </tr>

                            </thead>


                            <tbody>

                            {transactions.map((transaction) => (

                                <tr key={transaction.id}>

                                    <td>
                                        #{transaction.id}
                                    </td>

                                    <td className="reference-number">
                                        {transaction.referenceNumber}
                                    </td>

                                    <td>
                                        {transaction.merchantOrderId}
                                    </td>

                                    <td className="merchant-name">
                                        {formatAmount(
                                            transaction.amount,
                                            transaction.currency
                                        )}
                                    </td>

                                    <td>
                                        #{transaction.merchantId}
                                    </td>

                                    <td>
                                        #{transaction.terminalId}
                                    </td>

                                    <td>
                                            <span className={`status-badge ${transaction.status.toLowerCase()}`}>
                                                {transaction.status}
                                            </span>
                                    </td>

                                    <td>
                                        {formatDate(transaction.createdAt)}
                                    </td>

                                </tr>

                            ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

        </div>

    )

}

export default TransactionPage