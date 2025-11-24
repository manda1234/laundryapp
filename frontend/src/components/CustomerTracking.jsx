import { useState, useEffect } from 'react'
import './CustomerTracking.css'

function CustomerTracking() {
  const [orderId, setOrderId] = useState('')
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [recentOrders, setRecentOrders] = useState([])

  useEffect(() => {
    fetchRecentOrders()
  }, [])

  const fetchRecentOrders = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/orders?limit=5')
      const data = await response.json()
      setRecentOrders(data.slice(0, 5)) // Ambil 5 order terbaru
    } catch (error) {
      console.error('Error fetching recent orders:', error)
    }
  }

  const handleTrackOrder = async (e) => {
    e.preventDefault()
    
    if (!orderId) {
      setError('Masukkan ID Order')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`http://localhost:8080/api/orders/${orderId}`)
      if (!response.ok) {
        throw new Error('Order tidak ditemukan')
      }
      const orderData = await response.json()
      setOrder(orderData)
    } catch (err) {
      setError('Order tidak ditemukan. Pastikan ID order benar.')
      setOrder(null)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    const statusColors = {
      pending: '#f59e0b',
      processing: '#3b82f6',
      washing: '#8b5cf6',
      drying: '#06b6d4',
      ready: '#10b981',
      completed: '#059669',
      cancelled: '#dc2626'
    }
    return statusColors[status] || '#6b7280'
  }

  const getStatusProgress = (status) => {
    const steps = ['pending', 'processing', 'washing', 'drying', 'ready', 'completed']
    const currentIndex = steps.indexOf(status)
    return ((currentIndex + 1) / steps.length) * 100
  }

  return (
    <section id="tracking" className="tracking-section">
      <div className="container">
        <h2 className="section-title">📦 Lacak Pesanan Anda</h2>
        
        <div className="tracking-content">
          <div className="tracking-form">
            <h3>Cari Pesanan</h3>
            <form onSubmit={handleTrackOrder}>
              <div className="form-group">
                <label>Masukkan ID Order</label>
                <input
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="Contoh: 1, 2, 3, ..."
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Mencari...' : 'Lacak Pesanan'}
              </button>
            </form>
            
            {error && <div className="error-message">{error}</div>}

            {/* Recent Orders */}
            {recentOrders.length > 0 && (
              <div className="recent-orders">
                <h4>Pesanan Terbaru</h4>
                {recentOrders.map(recentOrder => (
                  <div 
                    key={recentOrder.id} 
                    className="recent-order-item"
                    onClick={() => {
                      setOrderId(recentOrder.id.toString())
                      handleTrackOrder({ preventDefault: () => {} })
                    }}
                  >
                    <span>#{recentOrder.order_number}</span>
                    <span className={`status ${recentOrder.status}`}>
                      {recentOrder.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {order && (
            <div className="order-details">
              <h3>Detail Pesanan</h3>
              
              {/* Progress Bar */}
              <div className="progress-container">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${getStatusProgress(order.status)}%` }}
                  ></div>
                </div>
                <div className="progress-labels">
                  <span>Pending</span>
                  <span>Processing</span>
                  <span>Washing</span>
                  <span>Drying</span>
                  <span>Ready</span>
                  <span>Completed</span>
                </div>
              </div>

              <div className="order-info">
                <div className="info-row">
                  <span>Order Number:</span>
                  <strong>{order.order_number}</strong>
                </div>
                <div className="info-row">
                  <span>Nama:</span>
                  <span>{order.user_name}</span>
                </div>
                <div className="info-row">
                  <span>Telepon:</span>
                  <span>{order.user_phone}</span>
                </div>
                <div className="info-row">
                  <span>Alamat:</span>
                  <span>{order.address}</span>
                </div>
                <div className="info-row">
                  <span>Total:</span>
                  <strong>Rp {order.total.toLocaleString()}</strong>
                </div>
                <div className="info-row">
                  <span>Status:</span>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status}
                  </span>
                </div>
                <div className="info-row">
                  <span>Tanggal Order:</span>
                  <span>{new Date(order.created_at).toLocaleDateString('id-ID')}</span>
                </div>
              </div>

              <div className="order-items">
                <h4>Items Pesanan</h4>
                {order.order_items.map(item => (
                  <div key={item.id} className="order-item">
                    <span className="item-name">{item.service.name}</span>
                    <span className="item-quantity">{item.quantity} kg</span>
                    <span className="item-subtotal">Rp {item.subtotal.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default CustomerTracking