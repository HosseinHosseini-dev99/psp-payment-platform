import { useEffect, useState } from 'react'

import {
    Monitor,
    RefreshCw,
    Plus,
    X
} from 'lucide-react'

import api from '../services/api'


function TerminalPage() {

    const [terminals, setTerminals] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [activeMerchants, setActiveMerchants] = useState([])
    const [merchantsLoading, setMerchantsLoading] = useState(true)
    const [merchantLoadError, setMerchantLoadError] = useState('')

    const [showForm, setShowForm] = useState(false)

    const [formData, setFormData] = useState({
        terminalNumber: '',
        serialNumber: '',
        merchantId: ''
    })

    const [submitting, setSubmitting] = useState(false)
    const [formError, setFormError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')

    // Fetch terminals from backend
    const fetchTerminals = async () => {

        try {

            const response = await api.get('/api/v1/terminals')

            setTerminals(response.data)

        } catch (err) {

            console.error(err)

            setError('Unable to load terminals.')

        } finally {

            setLoading(false)

        }
    }



    // Run when page loads
    useEffect(() => {

        let ignore = false

        // Fetch terminals
        api.get('/api/v1/terminals')

            .then(response => {

                if (!ignore) {
                    setTerminals(response.data)
                }

            })

            .catch(error => {

                if (!ignore) {
                    console.error(error)
                    setError('Unable to load terminals.')
                }

            })

            .finally(() => {

                if (!ignore) {
                    setLoading(false)
                }

            })


        // Fetch merchants
        api.get('/api/v1/merchants')

            .then(response => {

                if (!ignore) {

                    const active = response.data.filter(
                        merchant => merchant.status === 'ACTIVE'
                    )

                    setActiveMerchants(active)

                }

            })

            .catch(error => {

                if (!ignore) {
                    console.error(error)
                    setMerchantLoadError('Unable to load active merchants.')
                }

            })

            .finally(() => {

                if (!ignore) {
                    setMerchantsLoading(false)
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

    const handleSubmit = async (event) => {

        event.preventDefault()

        if (!formData.merchantId) {
            setFormError('Please select an active merchant.')
            return
        }

        setSubmitting(true)
        setFormError('')
        setSuccessMessage('')

        try {

            const requestData = {
                ...formData,
                merchantId: Number(formData.merchantId)
            }

            const response = await api.post(
                '/api/v1/terminals',
                requestData
            )

            setTerminals(current => [
                response.data,
                ...current
            ])

            setFormData({
                terminalNumber: '',
                serialNumber: '',
                merchantId: ''
            })

            setShowForm(false)

            setSuccessMessage('Terminal created successfully.')

        } catch (error) {

            console.error(error)

            if (error.response?.status === 409) {

                setFormError(
                    'Duplicate terminal information or merchant is not active.'
                )

            } else if (error.response?.status === 404) {

                setFormError('Selected merchant was not found.')

            } else if (error.response?.status === 400) {

                setFormError('Please check the entered information.')

            } else {

                setFormError('Unable to create terminal.')

            }

        } finally {

            setSubmitting(false)

        }
    }

    return (

        <div className="dashboard-content">

            <section className="page-heading">

                <div>
        <span className="eyebrow">
            PAYMENT OPERATIONS
        </span>

                    <h1>Terminals</h1>

                    <p>
                        Manage and monitor registered terminals.
                    </p>
                </div>

                <div className="merchant-actions">

                    <button
                        className="add-merchant-button"
                        onClick={() => {
                            setShowForm(!showForm)
                            setFormError('')
                            setSuccessMessage('')
                        }}
                    >
                        <Plus size={16} />
                        Add Terminal
                    </button>

                    <button
                        className="refresh-button"
                        onClick={() => {
                            setLoading(true)
                            setError('')
                            fetchTerminals()
                        }}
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
                            <h2>Register New Terminal</h2>

                            <p>
                                Enter terminal information and select its merchant.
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

                            <div className="form-group">

                                <label>Terminal Number</label>

                                <input
                                    type="text"
                                    name="terminalNumber"
                                    value={formData.terminalNumber}
                                    onChange={handleInputChange}
                                    placeholder="Enter terminal number"
                                    maxLength={30}
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>Serial Number</label>

                                <input
                                    type="text"
                                    name="serialNumber"
                                    value={formData.serialNumber}
                                    onChange={handleInputChange}
                                    placeholder="Enter device serial number"
                                    maxLength={100}
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>Merchant</label>

                                <select
                                    name="merchantId"
                                    value={formData.merchantId}
                                    onChange={handleInputChange}
                                    required
                                    disabled={merchantsLoading || activeMerchants.length === 0}
                                >

                                    <option value="">
                                        Select an active merchant
                                    </option>

                                    {activeMerchants.map((merchant) => (

                                        <option
                                            key={merchant.id}
                                            value={merchant.id}
                                        >
                                            {merchant.name} — {merchant.businessName}
                                            (ID: {merchant.id})
                                        </option>

                                    ))}

                                </select>

                                {merchantsLoading && (
                                    <span className="field-hint">
                            Loading merchants...
                        </span>
                                )}

                                {merchantLoadError && (
                                    <span className="field-error">
                            {merchantLoadError}
                        </span>
                                )}

                                {!merchantsLoading &&
                                    !merchantLoadError &&
                                    activeMerchants.length === 0 && (

                                        <span className="field-error">
                                No active merchants available.
                            </span>

                                    )}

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
                                disabled={submitting || merchantsLoading || activeMerchants.length === 0}
                            >
                                {submitting ? 'Creating...' : 'Create Terminal'}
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
                    <Monitor size={23} />
                </div>

                <div>

                    <span>Total Registered Terminals</span>

                    <h2>{terminals.length}</h2>

                </div>

            </section>


            {/* Terminal Table */}

            <section className="merchant-table-card">

                <div className="table-heading">

                    <div>
                        <h2>Terminal Directory</h2>

                        <p>
                            Registered payment terminals
                        </p>
                    </div>

                </div>


                {loading ? (

                    <div className="table-message">
                        Loading terminals...
                    </div>

                ) : error ? (

                    <div className="table-message error-message">
                        {error}
                    </div>

                ) : terminals.length === 0 ? (

                    <div className="table-message">
                        No terminals found.
                    </div>

                ) : (

                    <div className="table-wrapper">

                        <table className="merchant-table">

                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>Terminal Number</th>
                                <th>Serial Number</th>
                                <th>Merchant ID</th>
                                <th>Status</th>
                                <th>Created At</th>
                            </tr>
                            </thead>


                            <tbody>

                            {terminals.map((terminal) => (

                                <tr key={terminal.id}>

                                    <td>#{terminal.id}</td>

                                    <td className="merchant-name">
                                        {terminal.terminalNumber}
                                    </td>

                                    <td>
                                        {terminal.serialNumber}
                                    </td>

                                    <td>
                                        #{terminal.merchantId}
                                    </td>

                                    <td>
                                            <span className={`status-badge ${terminal.status.toLowerCase()}`}>
                                                {terminal.status}
                                            </span>
                                    </td>

                                    <td>
                                        {new Date(terminal.createdAt).toLocaleDateString()}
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

export default TerminalPage