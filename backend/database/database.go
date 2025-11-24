package database

import (
    "fmt"
    "log"

    
    "laundry-backend/config"
    "laundry-backend/models"
    
    "gorm.io/driver/mysql"
    "gorm.io/gorm"
)

var DB *gorm.DB

func Init() {
    var err error
    cfg := config.Load()

    dsn := fmt.Sprintf("%s:%s@tcp(%s:%d)/%s?charset=utf8mb4&parseTime=True&loc=Local",
        cfg.DBUser, cfg.DBPassword, cfg.DBHost, cfg.DBPort, cfg.DBName)

    DB, err = gorm.Open(mysql.Open(dsn), &gorm.Config{})
    if err != nil {
        log.Fatal("Failed to connect to MySQL database:", err)
    }

    // Auto migrate tables
    err = DB.AutoMigrate(
        &models.Service{},
        &models.Order{},
        &models.OrderItem{},
        &models.User{},
        &models.Payment{},
    )
    if err != nil {
        log.Fatal("Failed to migrate database:", err)
    }

    log.Println("✅ MySQL database connected successfully")
}

func GetDB() *gorm.DB {
    return DB
}