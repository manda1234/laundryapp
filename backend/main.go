package main

import (
    "encoding/json"
    "fmt"
    "log"
    "net/http"
    "strconv"
    "time"
    
    "github.com/gorilla/mux"
    "github.com/rs/cors"
    "github.com/joho/godotenv"
    "gorm.io/gorm"
    
    "laundry-backend/database"
    "laundry-backend/models"
)

var db *gorm.DB

func main() {
    err := godotenv.Load()
    if err != nil {
        log.Println("No .env file found")
    }

    database.Init()
    db = database.GetDB()

    seedSampleData()

    router := mux.NewRouter()

    // API Routes
    router.HandleFunc("/api/services", getServices).Methods("GET")
    router.HandleFunc("/api/services", createService).Methods("POST")
    router.HandleFunc("/api/orders", createOrder).Methods("POST")
    router.HandleFunc("/api/orders", getOrders).Methods("GET")
    router.HandleFunc("/api/orders/{id}", getOrder).Methods("GET")
    router.HandleFunc("/api/orders/{id}/status", updateOrderStatus).Methods("PUT")
    router.HandleFunc("/api/dashboard/stats", getDashboardStats).Methods("GET")

    // CORS setup - FIXED
    c := cors.New(cors.Options{
        AllowedOrigins: []string{"http://localhost:5173", "http://localhost:5174", "http://localhost:3000"},
        AllowedMethods: []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
        AllowedHeaders: []string{"Content-Type", "Authorization", "Accept"},
        AllowCredentials: true,
    })

    handler := c.Handler(router)

    log.Println("🚀 Laundry API server running on port 8080")
    log.Fatal(http.ListenAndServe(":8080", handler))
}

func generateOrderNumber() string {
    var count int64
    db.Model(&models.Order{}).Where("created_at >= ?", time.Now().Format("2006-01-02")).Count(&count)
    date := time.Now().Format("02012006")
    return fmt.Sprintf("LAU-%s-%04d", date, count+1)
}

func seedSampleData() {
    var serviceCount int64
    db.Model(&models.Service{}).Count(&serviceCount)
    
    if serviceCount == 0 {
        services := []models.Service{
            {
                Name:        "Laundry Reguler",
                Description: "Cuci dan setrika biasa, selesai dalam 2 hari",
                Price:       8000,
                Duration:    48,
                ImageURL:    "/images/reguler.jpg",
                Category:    "reguler",
                IsActive:    true,
                CreatedAt:   time.Now(),
                UpdatedAt:   time.Now(),
            },
            {
                Name:        "Laundry Express",
                Description: "Cuci dan setrika cepat, selesai dalam 6 jam",
                Price:       12000,
                Duration:    6,
                ImageURL:    "/images/express.jpg",
                Category:    "express",
                IsActive:    true,
                CreatedAt:   time.Now(),
                UpdatedAt:   time.Now(),
            },
            {
                Name:        "Dry Cleaning",
                Description: "Dry cleaning untuk pakaian khusus",
                Price:       20000,
                Duration:    72,
                ImageURL:    "/images/dry-clean.jpg",
                Category:    "premium",
                IsActive:    true,
                CreatedAt:   time.Now(),
                UpdatedAt:   time.Now(),
            },
        }
        
        db.Create(&services)
        log.Printf("✅ Seeded %d services successfully\n", len(services))
    }
}

// ==================== HANDLER FUNCTIONS ====================

func getServices(w http.ResponseWriter, r *http.Request) {
    var services []models.Service
    db.Find(&services)
    w.Header().Set("Content-Type", "application/json")
    w.Header().Set("Access-Control-Allow-Origin", "*")
    json.NewEncoder(w).Encode(services)
}

func createService(w http.ResponseWriter, r *http.Request) {
    var service models.Service
    if err := json.NewDecoder(r.Body).Decode(&service); err != nil {
        http.Error(w, err.Error(), http.StatusBadRequest)
        return
    }
    service.CreatedAt = time.Now()
    service.UpdatedAt = time.Now()
    db.Create(&service)
    w.Header().Set("Content-Type", "application/json")
    w.Header().Set("Access-Control-Allow-Origin", "*")
    w.WriteHeader(http.StatusCreated)
    json.NewEncoder(w).Encode(service)
}

func createOrder(w http.ResponseWriter, r *http.Request) {
    // Set CORS headers
    w.Header().Set("Access-Control-Allow-Origin", "*")
    w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
    w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

    // Handle preflight OPTIONS request
    if r.Method == "OPTIONS" {
        w.WriteHeader(http.StatusOK)
        return
    }

    var orderRequest struct {
        UserName  string `json:"user_name"`
        UserPhone string `json:"user_phone"`
        UserEmail string `json:"user_email"`
        Address   string `json:"address"`
        Items     []struct {
            ServiceID uint    `json:"service_id"`
            Quantity  float64 `json:"quantity"`
        } `json:"items"`
    }
    
    if err := json.NewDecoder(r.Body).Decode(&orderRequest); err != nil {
        http.Error(w, err.Error(), http.StatusBadRequest)
        return
    }
    
    var total float64
    var orderItems []models.OrderItem
    
    for _, item := range orderRequest.Items {
        var service models.Service
        if err := db.First(&service, item.ServiceID).Error; err != nil {
            http.Error(w, "Service not found", http.StatusBadRequest)
            return
        }
        
        subtotal := service.Price * item.Quantity
        total += subtotal
        
        orderItems = append(orderItems, models.OrderItem{
            ServiceID: item.ServiceID,
            Quantity:  item.Quantity,
            Subtotal:  subtotal,
        })
    }
    
    order := models.Order{
        OrderNumber: generateOrderNumber(),
        UserName:    orderRequest.UserName,
        UserPhone:   orderRequest.UserPhone,
        UserEmail:   orderRequest.UserEmail,
        Address:     orderRequest.Address,
        Status:      "pending",
        Total:       total,
        CreatedAt:   time.Now(),
        UpdatedAt:   time.Now(),
        OrderItems:  orderItems,
    }
    
    db.Create(&order)
    db.Preload("OrderItems.Service").First(&order, order.ID)
    
    w.Header().Set("Content-Type", "application/json")
    w.WriteHeader(http.StatusCreated)
    json.NewEncoder(w).Encode(order)
}

func getOrders(w http.ResponseWriter, r *http.Request) {
    var orders []models.Order
    db.Preload("OrderItems.Service").Order("created_at DESC").Find(&orders)
    w.Header().Set("Content-Type", "application/json")
    w.Header().Set("Access-Control-Allow-Origin", "*")
    json.NewEncoder(w).Encode(orders)
}

func getOrder(w http.ResponseWriter, r *http.Request) {
    vars := mux.Vars(r)
    id, _ := strconv.Atoi(vars["id"])
    
    var order models.Order
    if err := db.Preload("OrderItems.Service").First(&order, id).Error; err != nil {
        http.Error(w, "Order not found", http.StatusNotFound)
        return
    }
    
    w.Header().Set("Content-Type", "application/json")
    w.Header().Set("Access-Control-Allow-Origin", "*")
    json.NewEncoder(w).Encode(order)
}

func updateOrderStatus(w http.ResponseWriter, r *http.Request) {
    vars := mux.Vars(r)
    id, _ := strconv.Atoi(vars["id"])
    
    var statusUpdate struct {
        Status string `json:"status"`
    }
    
    if err := json.NewDecoder(r.Body).Decode(&statusUpdate); err != nil {
        http.Error(w, err.Error(), http.StatusBadRequest)
        return
    }
    
    var order models.Order
    if err := db.First(&order, id).Error; err != nil {
        http.Error(w, "Order not found", http.StatusNotFound)
        return
    }
    
    order.Status = statusUpdate.Status
    order.UpdatedAt = time.Now()
    db.Save(&order)
    
    w.Header().Set("Content-Type", "application/json")
    w.Header().Set("Access-Control-Allow-Origin", "*")
    json.NewEncoder(w).Encode(order)
}

func getDashboardStats(w http.ResponseWriter, r *http.Request) {
    var stats struct {
        TotalOrders    int64   `json:"total_orders"`
        TotalRevenue   float64 `json:"total_revenue"`
        PendingOrders  int64   `json:"pending_orders"`
        ActiveServices int64   `json:"active_services"`
    }
    
    db.Model(&models.Order{}).Count(&stats.TotalOrders)
    db.Model(&models.Order{}).Select("COALESCE(SUM(total), 0)").Scan(&stats.TotalRevenue)
    db.Model(&models.Order{}).Where("status = ?", "pending").Count(&stats.PendingOrders)
    db.Model(&models.Service{}).Where("is_active = ?", true).Count(&stats.ActiveServices)
    
    w.Header().Set("Content-Type", "application/json")
    w.Header().Set("Access-Control-Allow-Origin", "*")
    json.NewEncoder(w).Encode(stats)
}