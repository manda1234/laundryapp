import { useState, useEffect } from 'react'
import './OrderReceipt.css'

function OrderReceipt({ order, onClose }) {
  const [currentDate] = useState(new Date())
  
  const handlePrint = () => {
    window.print()
  }

  const handleCopyToClipboard = async () => {
    const receiptText = `
🧺 FRESH LAUNDRY RECEIPT
===============================
Order Number: ${order.order_number}
Tanggal: ${new Date(order.created_at).toLocaleDateString('id-ID')}
Waktu: ${new Date(order.created_at).toLocaleTimeString('id-ID')}
-------------------------------
CUSTOMER:
${order.user_name}
${order.user_phone}
${order.user_email || '-'}
${order.address}
-------------------------------
LAYANAN:
${order.order_items.map(item => 
  `• ${item.service.name} - ${item.quantity}kg = Rp ${item.subtotal.toLocaleString()}`
).join('\n')}
-------------------------------
TOTAL: Rp ${order.total.toLocaleString()}
STATUS: ${order.status.toUpperCase()}
===============================
Terima kasih atas pesanan Anda!
Simpan ID Order: ${order.id}
Untuk melacak: Klik menu "Lacak"
    `.trim()

    try {
      await navigator.clipboard.writeText(receiptText)
      alert('Struk berhasil disalin ke clipboard! 📋')
    } catch (err) {
      // Fallback untuk browser yang tidak support clipboard
      const textArea = document.createElement('textarea')
      textArea.value = receiptText
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      alert('Struk berhasil disalin! 📋')
    }
  }

  return (
    <div className="receipt-modal">
      <div className="receipt-content">
        <div className="receipt-header">
          <h2>🧺 Struk Pesanan</h2>
          <button onClick={onClose} className="close-btn">×</button>
        </div>

        <div className="receipt-body" id="receipt-print">
          {/* Header Receipt */}
          <div className="receipt-company">
            <h3>FRESH LAUNDRY</h3>
            <p>Jl. Laundry No. 123, Jakarta</p>
            <p>📞 0812-3456-7890</p>
          </div>

          <div className="receipt-divider"></div>

          {/* Order Info */}
          <div className="receipt-info">
            <div className="info-row">
              <span>Order #:</span>
              <strong>{order.order_number}</strong>
            </div>
            <div className="info-row">
              <span>Tanggal:</span>
              <span>{new Date(order.created_at).toLocaleDateString('id-ID')}</span>
            </div>
            <div className="info-row">
              <span>Waktu:</span>
              <span>{new Date(order.created_at).toLocaleTimeString('id-ID')}</span>
            </div>
          </div>

          <div className="receipt-divider"></div>

          {/* Customer Info */}
          <div className="customer-info">
            <h4>Customer</h4>
            <p><strong>{order.user_name}</strong></p>
            <p>{order.user_phone}</p>
            <p>{order.user_email || '-'}</p>
            <p className="address">{order.address}</p>
          </div>

          <div className="receipt-divider"></div>

          {/* Order Items */}
          <div className="order-items">
            <h4>Layanan</h4>
            {order.order_items.map((item, index) => (
              <div key={item.id} className="item-row">
                <div className="item-name">
                  {item.service.name}
                  <span className="item-duration">({item.service.duration} jam)</span>
                </div>
                <div className="item-details">
                  <span>{item.quantity} kg × Rp {item.service.price.toLocaleString()}</span>
                  <span className="item-subtotal">Rp {item.subtotal.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="receipt-divider"></div>

          {/* Total */}
          <div className="total-section">
            <div className="total-row">
              <span>TOTAL:</span>
              <strong className="total-amount">Rp {order.total.toLocaleString()}</strong>
            </div>
          </div>

          <div className="receipt-divider"></div>

          {/* Status & Notes */}
          <div className="status-section">
            <div className="status-info">
              <span>Status:</span>
              <span className={`status-badge ${order.status}`}>
                {order.status.toUpperCase()}
              </span>
            </div>
            <div className="tracking-info">
              <p><strong>ID Order: {order.id}</strong></p>
              <p>Gunakan ID ini untuk melacak pesanan Anda</p>
            </div>
          </div>

          <div className="receipt-divider"></div>

          {/* Footer */}
          <div className="receipt-footer">
            <p><strong>Terima kasih atas pesanan Anda! 🎉</strong></p>
            <p>Pesanan akan dijemput dalam 1-2 jam</p>
            <p>Hubungi kami jika ada pertanyaan</p>
          </div>
        </div>

        <div className="receipt-actions">
          <button onClick={handleCopyToClipboard} className="btn btn-secondary">
            📋 Copy Struk
          </button>
          <button onClick={handlePrint} className="btn btn-primary">
            🖨️ Print Struk
          </button>
          <button onClick={onClose} className="btn btn-outline">
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderReceipt