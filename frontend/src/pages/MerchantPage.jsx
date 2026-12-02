import { useEffect, useState } from 'react'

import {
    Store,
    RefreshCw,
    Plus,
    X
} from 'lucide-react'

import api from '../services/api'


function MerchantPage() {

    // State variables
    const [merchants, setMerchants] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [showForm, setShowForm] = useState(false)

    const [formData, setFormData] = useState({
        name: '',
        businessName: '',
        nationalCode: '',
        phoneNumber: ''
    })

    const [submitting, setSubmitting] = useState(false)
    const [formError, setFormError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')


    const handleInputChange = (event) => {

        const { name, value } = event.target

        setFormData(current => ({
            ...current,
            [name]: value
        }))

    }

    const handleSubmit = async (event) => {

        event.preventDefault()

        setSubmitting(true)
        setFormError('')
        setSuccessMessage('')

        try {

            const response = await api.post(
                '/api/v1/merchants',
                formData
            )

            setMerchants(current => [
                ...current,
                response.data
            ])

            setFormData({
                name: '',
                businessName: '',
                nationalCode: '',
                phoneNumber: ''
            })

            setShowForm(false)

            setSuccessMessage('Merchant created successfully.')

        } catch (error) {

            if (error.response?.status === 409) {

                setFormError('This national code already exists.')

            } else if (error.response?.status === 400) {

                setFormError('Please check the entered information.')

            } else {

                setFormError('Unable to create merchant.')

            }

        } finally {

            setSubmitting(false)

        }
    }



    // Fetch merchants when component loads
    useEffect(() => {

        const fetchMerchants = async () => {

            try {

                setLoading(true)
                setError('')

                const response = await api.get('/api/v1/merchants')

                setMerchants(response.data)

            } catch (err) {

                console.error(err)

                setError(
                    'Unable to load merchants. Please check the backend connection.'
                )

            } finally {

                setLoading(false)

            }

        }

        fetchMerchants()

    }, [])


    return (

        <div className="dashboard-content">


            {/* Page Heading */}

            <section className="page-heading">

                <div>
        <span className="eyebrow">
            PAYMENT OPERATIONS
        </span>

                    <h1>Merchants</h1>

                    <p>
                        Manage and monitor registered merchants.
                    </p>
                </div>

                <div className="merchant-actions">

                    <button
                        className="add-merchant-button"
                        onClick={() => {
                            setShowForm(!showForm)
                            setFormError('')
                        }}
                    >
                        <Plus size={16} />
                        Add Merchant
                    </button>

                    <button
                        className="refresh-button"
                        onClick={() => window.location.reload()}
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
                            <h2>Register New Merchant</h2>

                            <p>
                                Enter the merchant information below.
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

                                <label>Merchant Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Enter merchant name"
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>Business Name</label>

                                <input
                                    type="text"
                                    name="businessName"
                                    value={formData.businessName}
                                    onChange={handleInputChange}
                                    placeholder="Enter business name"
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>National Code</label>

                                <input
                                    type="text"
                                    name="nationalCode"
                                    value={formData.nationalCode}
                                    onChange={handleInputChange}
                                    placeholder="10-digit national code"
                                    maxLength={10}
                                    pattern="[0-9]{10}"
                                    required
                                />

                            </div>


                            <div className="form-group">

                                <label>Phone Number</label>

                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleInputChange}
                                    placeholder="09123456789"
                                    maxLength={11}
                                    pattern="09[0-9]{9}"
                                    required
                                />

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
                                disabled={submitting}
                            >
                                {submitting ? 'Creating...' : 'Create Merchant'}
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
                    <Store size={23} />
                </div>

                <div>
                    <span>Total Registered Merchants</span>

                    <h2>
                        {merchants.length}
                    </h2>
                </div>

            </section>


            {/* Merchant Table */}

            <section className="merchant-table-card">

                <div className="table-heading">

                    <div>
                        <h2>Merchant Directory</h2>

                        <p>
                            Registered merchants in PSP platform
                        </p>
                    </div>

                </div>


                {loading ? (

                    <div className="table-message">
                        Loading merchants...
                    </div>

                ) : error ? (

                    <div className="table-message error-message">
                        {error}
                    </div>

                ) : merchants.length === 0 ? (

                    <div className="table-message">
                        No merchants found.
                    </div>

                ) : (

                    <div className="table-wrapper">

                        <table className="merchant-table">

                            <thead>

                            <tr>
                                <th>ID</th>
                                <th>Merchant Name</th>
                                <th>Business Name</th>
                                <th>Phone Number</th>
                                <th>Status</th>
                                <th>Created At</th>
                            </tr>

                            </thead>


                            <tbody>

                            {merchants.map((merchant) => (

                                <tr key={merchant.id}>

                                    <td>
                                        #{merchant.id}
                                    </td>

                                    <td className="merchant-name">
                                        {merchant.name}
                                    </td>

                                    <td>
                                        {merchant.businessName}
                                    </td>

                                    <td>
                                        {merchant.phoneNumber}
                                    </td>

                                    <td>
                                            <span className={`status-badge ${merchant.status.toLowerCase()}`}>
                                                {merchant.status}
                                            </span>
                                    </td>

                                    <td>
                                        {new Date(merchant.createdAt).toLocaleDateString()}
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

export default MerchantPage