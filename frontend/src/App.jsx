import { useState, useEffect } from 'react'
import './App.css'
import AdminDashboard from    './components/AdminDashboard'
import CustomerTracking from './components/CustomerTracking'
import OrderReceipt from './components/OrderReceipt'

function App() {
  const [services, setServices] = useState([])
  const [orderCount, setOrderCount] = useState(0)
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    items: []
  })
  const [selectedService, setSelectedService] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [isOrdering, setIsOrdering] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isAdmin, setIsAdmin] = useState(false)
  const [showReceipt, setShowReceipt] = useState(false)
  const [currentOrder, setCurrentOrder] = useState(null)
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [adminPassword, setAdminPassword] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/services')
      const data = await response.json()
      setServices(data)
    } catch (error) {
      console.error('Error fetching data, using fake data:', error)
      // Fake data sementara
      setServices([
        {
          id: 1,
          name: "Laundry Reguler",
          description: "Cuci dan setrika biasa, selesai dalam 2 hari",
          price: 8000,
          duration: 48,
          category: "reguler"
        },
        {
          id: 2, 
          name: "Laundry Express",
          description: "Cuci dan setrika cepat, selesai dalam 6 jam",
          price: 12000,
          duration: 6,
          category: "express"
        },
        {
          id: 3,
          name: "Dry Cleaning", 
          description: "Dry cleaning untuk pakaian khusus",
          price: 20000,
          duration: 72,
          category: "premium"
        }
      ])
    }
  }

  const handleCreateOrder = async () => {
    if (!selectedService || !orderForm.name || !orderForm.phone || !orderForm.address) {
      alert('Harap isi semua field yang diperlukan!')
      return
    }

    setIsOrdering(true)

    try {
      const orderData = {
        user_name: orderForm.name,
        user_phone: orderForm.phone,
        user_email: orderForm.email,
        address: orderForm.address,
        items: [
          {
            service_id: selectedService.id,
            quantity: quantity
          }
        ]
      }

      const response = await fetch('http://localhost:8080/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      })

      if (!response.ok) {
        throw new Error('Gagal membuat pesanan')
      }

      const result = await response.json()
      
      // Tampilkan struk setelah order berhasil
      setCurrentOrder(result)
      setShowReceipt(true)
      
      // Reset form
      setSelectedService(null)
      setOrderForm({ name: '', phone: '', email: '', address: '', items: [] })
      setQuantity(1)
      setOrderCount(prev => prev + 1)
      
    } catch (error) {
      console.error('Error creating order:', error)
      alert('Gagal membuat pesanan. Silakan coba lagi.')
    } finally {
      setIsOrdering(false)
    }
  }

  const handleAdminLogin = () => {
    if (adminPassword === 'admin123') {
      setIsAdmin(true)
      setShowAdminLogin(false)
      setAdminPassword('')
      alert('Admin mode diaktifkan! 👑')
    } else {
      alert('Password admin salah!')
    }
  }

  const renderSection = () => {
    switch(activeSection) {
      case 'admin':
        return <AdminDashboard />
      case 'tracking':
        return <CustomerTracking />
      default:
        return renderHomeSection()
    }
  }

  const renderHomeSection = () => {
    return (
      <>
        {/* Hero Section */}
    {/* Hero Section */}
<section style={{
  background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
  color: 'white',
  padding: '6rem 1rem', // dari 4rem
  textAlign: 'center'
}}>
  <div style={{ maxWidth: '1000px', margin: '0 auto' }}> {/* dari 800px */}
    <h2 style={{ 
      fontSize: '4rem', // dari 2.5rem
      marginBottom: '2rem', 
      fontWeight: 'bold',
      lineHeight: '1.2'
    }}>
      Laundry Cepat & Terpercaya
    </h2>
    <p style={{ 
      fontSize: '1.5rem', // dari 1.2rem
      marginBottom: '3rem', 
      opacity: 0.9,
      lineHeight: '1.6'
    }}>
      Cuci, setrika, dan dry cleaning dengan hasil maksimal. Free pickup & delivery area terjangkau.
    </p>
    
    <button style={{
      background: '#10b981',
      color: 'white',
      border: 'none',
      padding: '1.5rem 3rem', // dari 1rem 2rem
      borderRadius: '12px',
      fontSize: '1.3rem', // dari 1.1rem
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginBottom: '3rem'
    }}>
      Pesan Sekarang
    </button>

    {/* Order Counter - Perbesar juga */}
    <div style={{
      display: 'flex', 
      gap: '3rem', // dari 2rem
      justifyContent: 'center', 
      marginTop: '3rem',
      flexWrap: 'wrap'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ 
          fontSize: '3.5rem', // dari 2.5rem
          fontWeight: 'bold' 
        }}>{orderCount}</div>
        <div style={{ 
          fontSize: '1.2rem', // lebih besar
          opacity: 0.9 
        }}>Pesanan Hari Ini</div>
      </div>
      {/* ... counter lainnya */}
    </div>
  </div>
</section>
        {/* Services Section */}
        <section id="services-section" style={{ 
          padding: '4rem 1rem', 
          maxWidth: '1200px', 
          margin: '0 auto' 
        }}>
          <h2 style={{ 
            textAlign: 'center', 
            marginBottom: '3rem', 
            fontSize: '2.5rem',
            color: '#1f2937'
          }}>
            Layanan Kami
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {services.map(service => (
              <div key={service.id} style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '12px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                border: '2px solid transparent'
              }} 
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)'
                e.currentTarget.style.borderColor = '#2563eb'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)'
                e.currentTarget.style.borderColor = 'transparent'
              }}
              onClick={() => {
                setSelectedService(service)
                setQuantity(1)
              }}
              >
                <div style={{
                  fontSize: '3rem', 
                  marginBottom: '1rem',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto'
                }}>
                  {service.category === 'express' ? '⚡' : 
                  service.category === 'premium' ? '👑' : '🧺'}
                </div>
                
                <h3 style={{ 
                  color: '#1f2937', 
                  marginBottom: '1rem',
                  fontSize: '1.5rem'
                }}>
                  {service.name}
                </h3>
                
                <p style={{ 
                  color: '#6b7280', 
                  marginBottom: '1.5rem',
                  lineHeight: '1.6'
                }}>
                  {service.description}
                </p>
                
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.5rem'
                }}>
                  <span style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    color: '#2563eb'
                  }}>
                    Rp {service.price.toLocaleString()}/kg
                  </span>
                  <span style={{
                    background: '#f3f4f6',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    color: '#6b7280',
                    fontWeight: '500'
                  }}>
                    ⏱️ {service.duration} jam
                  </span>
                </div>
                
                <button style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)'
                  e.target.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.4)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)'
                  e.target.style.boxShadow = 'none'
                }}
                >
                  🛒 Pilih Layanan
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Order Modal */}
        {selectedService && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem'
          }}>
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '12px',
              maxWidth: '500px',
              width: '100%',
              maxHeight: '90vh',
              overflow: 'auto'
            }}>
              <h3 style={{ marginBottom: '1rem', color: '#1f2937' }}>Pesan {selectedService.name}</h3>
              
              <div style={{ 
                background: '#f8fafc', 
                padding: '1rem', 
                borderRadius: '8px',
                marginBottom: '1.5rem'
              }}>
                <p><strong>Layanan:</strong> {selectedService.name}</p>
                <p><strong>Harga:</strong> Rp {selectedService.price.toLocaleString()}/kg</p>
                <p><strong>Durasi:</strong> {selectedService.duration} jam</p>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
                  Jumlah (kg):
                </label>
                <input 
                  type="number" 
                  min="0.5" 
                  step="0.5"
                  value={quantity}
                  onChange={(e) => setQuantity(parseFloat(e.target.value))}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
                  Nama Lengkap: *
                </label>
                <input 
                  type="text"
                  value={orderForm.name}
                  onChange={(e) => setOrderForm({...orderForm, name: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                  placeholder="Masukkan nama lengkap"
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
                  Nomor Telepon: *
                </label>
                <input 
                  type="tel"
                  value={orderForm.phone}
                  onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                  placeholder="Contoh: 081234567890"
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
                  Email (opsional):
                </label>
                <input 
                  type="email"
                  value={orderForm.email}
                  onChange={(e) => setOrderForm({...orderForm, email: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                  placeholder="email@contoh.com"
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>
                  Alamat: *
                </label>
                <textarea 
                  value={orderForm.address}
                  onChange={(e) => setOrderForm({...orderForm, address: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    minHeight: '80px',
                    resize: 'vertical'
                  }}
                  placeholder="Masukkan alamat lengkap untuk pickup"
                />
              </div>

              <div style={{ 
                background: '#ecfdf5', 
                padding: '1rem', 
                borderRadius: '8px',
                marginBottom: '1.5rem',
                border: '1px solid #a7f3d0'
              }}>
                <h4 style={{ marginBottom: '0.5rem', color: '#065f46' }}>Ringkasan Pesanan</h4>
                <p><strong>Subtotal:</strong> Rp {(selectedService.price * quantity).toLocaleString()}</p>
                <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#065f46' }}>
                  <strong>Total:</strong> Rp {(selectedService.price * quantity).toLocaleString()}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button 
                  onClick={() => setSelectedService(null)}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    background: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#4b5563'}
                  onMouseLeave={(e) => e.target.style.background = '#6b7280'}
                >
                  Batal
                </button>
                <button 
                  onClick={handleCreateOrder}
                  disabled={isOrdering || !orderForm.name || !orderForm.phone || !orderForm.address}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    background: isOrdering ? '#9ca3af' : '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    cursor: isOrdering ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isOrdering && orderForm.name && orderForm.phone && orderForm.address) {
                      e.target.style.background = '#059669'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isOrdering && orderForm.name && orderForm.phone && orderForm.address) {
                      e.target.style.background = '#10b981'
                    }
                  }}
                >
                  {isOrdering ? 'Memproses...' : 'Pesan Sekarang'}
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    )
  }

  return (
    <div className="App">
      {/* Header */}
      <header style={{
        background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
        color: 'white',
        padding: '1rem 0',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '2rem' }}>🧺</span>
            <h1 style={{ fontSize: '1.5rem', cursor: 'pointer' }} 
                onClick={() => setActiveSection('home')}>
              FreshLaundry
            </h1>
          </div>
          
          <nav style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button 
              onClick={() => setActiveSection('home')}
              style={{
                background: activeSection === 'home' ? 'rgba(255,255,255,0.2)' : 'transparent',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              🏠 Home
            </button>
            
            {/* Hanya tampil jika admin */}
            {isAdmin && (
              <button 
                onClick={() => setActiveSection('admin')}
                style={{
                  background: activeSection === 'admin' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                📊 Admin
              </button>
            )}
            
            <button 
              onClick={() => setActiveSection('tracking')}
              style={{
                background: activeSection === 'tracking' ? 'rgba(255,255,255,0.2)' : 'transparent',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              📦 Lacak
            </button>

            {/* Tombol Admin Login/Logout */}
            {!isAdmin ? (
              <button 
                onClick={() => setShowAdminLogin(true)}
                style={{
                  background: '#6b7280',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}
                title="Login sebagai Admin"
              >
                🔑 Admin
              </button>
            ) : (
              <button 
                onClick={() => setIsAdmin(false)}
                style={{
                  background: '#dc2626',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}
              >
                👤 Logout
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {renderSection()}
      </main>

      {/* Footer */}
      <footer style={{
        background: '#1f2937',
        color: 'white',
        padding: '3rem 1rem',
        textAlign: 'center',
        marginTop: '4rem'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>🧺 FreshLaundry</h3>
          <p style={{ marginBottom: '2rem', opacity: 0.8 }}>
            Layanan laundry profesional dengan kualitas terbaik
          </p>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: '2rem',
            marginBottom: '2rem',
            flexWrap: 'wrap'
          }}>
            <span>📞 0812-3456-7890</span>
            <span>📧 hello@freshlaundry.com</span>
            <span>⏰ 08:00 - 20:00 WIB</span>
          </div>
          <p style={{ opacity: 0.6 }}>
            &copy; 2024 FreshLaundry. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000
        }}>
          <div style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '12px',
            maxWidth: '400px',
            width: '100%'
          }}>
            <h3 style={{ marginBottom: '1rem' }}>🔐 Admin Login</h3>
            <p style={{ marginBottom: '1rem', color: '#6b7280' }}>Masukkan password admin:</p>
            <input
              type="password"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              placeholder="Password admin"
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                marginBottom: '1.5rem',
                fontSize: '1rem'
              }}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAdminLogin()
                }
              }}
            />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={() => setShowAdminLogin(false)}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: '#6b7280',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Batal
              </button>
              <button 
                onClick={handleAdminLogin}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              >
                Login
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Receipt Modal */}
      {showReceipt && currentOrder && (
        <OrderReceipt 
          order={currentOrder} 
          onClose={() => {
            setShowReceipt(false)
            setCurrentOrder(null)
          }} 
        />
      )}
    </div>
  )
}

export default App