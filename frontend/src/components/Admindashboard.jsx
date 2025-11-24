import { useState, useEffect } from 'react'
import './AdminDashboard.css'

function AdminDashboard() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOrders()
  }, [])

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/orders')
      const data = await response.json()
      setOrders(data)
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:8080/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus })
      })

      if (response.ok) {
        fetchOrders() // Refresh data
        alert('Status berhasil diupdate!')
      }
    } catch (error) {
      console.error('Error updating status:', error)
      alert('Gagal update status')
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      processing: '#3b82f6',
      washing: '#8b5cf6',
      drying: '#06b6d4',
      ready: '#10b981',
      completed: '#059669',
      cancelled: '#dc2626'
    }
    return colors[status] || '#6b7280'
  }

  if (loading) {
    return (
      <section id="admin" className="admin-section">
        <div className="container">
          <div className="loading">Memuat data pesanan...</div>
        </div>
      </section>
    )
  }

  return (
    <section id="admin" className="admin-section">
      <div className="container">
        <h2 className="section-title">📊 Admin Dashboard</h2>
        
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{orders.length}</div>
            <div className="stat-label">Total Pesanan</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {orders.filter(order => order.status === 'pending').length}
            </div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {orders.filter(order => order.status === 'completed').length}
            </div>
            <div className="stat-label">Selesai</div>
          </div>
        </div>

        <div className="orders-table">
          <h3>Daftar Pesanan ({orders.length})</h3>
          
          {orders.length === 0 ? (
            <div className="empty-state">
              <p>Belum ada pesanan</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Layanan</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td>
                        <strong>{order.order_number}</strong>
                        <br />
                        <small>{new Date(order.created_at).toLocaleDateString('id-ID')}</small>
                      </td>
                      <td>
                        <div>
                          <strong>{order.user_name}</strong>
                          <br />
                          <small>{order.user_phone}</small>
                        </div>
                      </td>
                      <td>
                        {order.order_items.map(item => (
                          <div key={item.id} className="service-item">
                            {item.service.name} ({item.quantity}kg)
                          </div>
                        ))}
                      </td>
                      <td>
                        <strong>Rp {order.total.toLocaleString()}</strong>
                      </td>
                      <td>
                        <span 
                          className="status-badge"
                          style={{ backgroundColor: getStatusColor(order.status) }}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <select 
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          className="status-select"
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="washing">Washing</option>
                          <option value="drying">Drying</option>
                          <option value="ready">Ready</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default AdminDashboard