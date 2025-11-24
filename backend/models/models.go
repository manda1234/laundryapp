package models

import (
    "time"
   
)

type Service struct {
    ID          uint      `gorm:"primaryKey;autoIncrement" json:"id"`
    Name        string    `gorm:"type:varchar(255);not null" json:"name"`
    Description string    `gorm:"type:text" json:"description"`
    Price       float64   `gorm:"type:decimal(10,2);not null" json:"price"`
    Duration    int       `gorm:"type:int;not null" json:"duration"`
    ImageURL    string    `gorm:"type:varchar(500)" json:"image_url"`
    Category    string    `gorm:"type:varchar(100);not null" json:"category"`
    IsActive    bool      `gorm:"type:boolean;default:true" json:"is_active"`
    CreatedAt   time.Time `json:"created_at"`
    UpdatedAt   time.Time `json:"updated_at"`
}

type Order struct {
    ID          uint      `gorm:"primaryKey;autoIncrement" json:"id"`
    OrderNumber string    `gorm:"type:varchar(100);uniqueIndex;not null" json:"order_number"`
    UserName    string    `gorm:"type:varchar(255);not null" json:"user_name"`
    UserPhone   string    `gorm:"type:varchar(50);not null" json:"user_phone"`
    UserEmail   string    `gorm:"type:varchar(255)" json:"user_email"`
    Address     string    `gorm:"type:text;not null" json:"address"`
    Status      string    `gorm:"type:varchar(50);default:'pending'" json:"status"`
    Total       float64   `gorm:"type:decimal(10,2);not null" json:"total"`
    Notes       string    `gorm:"type:text" json:"notes"`
    CreatedAt   time.Time `json:"created_at"`
    UpdatedAt   time.Time `json:"updated_at"`
    
    OrderItems []OrderItem `gorm:"foreignKey:OrderID" json:"order_items"`
    Payments   []Payment   `gorm:"foreignKey:OrderID" json:"payments"`
}

type OrderItem struct {
    ID        uint    `gorm:"primaryKey;autoIncrement" json:"id"`
    OrderID   uint    `gorm:"type:int;not null" json:"order_id"`
    ServiceID uint    `gorm:"type:int;not null" json:"service_id"`
    Quantity  float64 `gorm:"type:decimal(10,2);not null" json:"quantity"`
    Subtotal  float64 `gorm:"type:decimal(10,2);not null" json:"subtotal"`
    
    Service Service `gorm:"foreignKey:ServiceID" json:"service"`
}

type Payment struct {
    ID            uint      `gorm:"primaryKey;autoIncrement" json:"id"`
    OrderID       uint      `gorm:"type:int;not null" json:"order_id"`
    Amount        float64   `gorm:"type:decimal(10,2);not null" json:"amount"`
    PaymentMethod string    `gorm:"type:varchar(50);not null" json:"payment_method"`
    Status        string    `gorm:"type:varchar(50);default:'pending'" json:"status"`
    PaymentDate   time.Time `json:"payment_date"`
    CreatedAt     time.Time `json:"created_at"`
}

type User struct {
    ID        uint      `gorm:"primaryKey;autoIncrement" json:"id"`
    Name      string    `gorm:"type:varchar(255);not null" json:"name"`
    Email     string    `gorm:"type:varchar(255);uniqueIndex;not null" json:"email"`
    Phone     string    `gorm:"type:varchar(50);not null" json:"phone"`
    Password  string    `gorm:"type:varchar(255);not null" json:"-"`
    Role      string    `gorm:"type:varchar(50);default:'customer'" json:"role"`
    CreatedAt time.Time `json:"created_at"`
}