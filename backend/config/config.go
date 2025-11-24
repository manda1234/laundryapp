package config

import (
    "os"
    "strconv"
)

type Config struct {
    DBType     string
    DBHost     string
    DBPort     int
    DBUser     string
    DBPassword string
    DBName     string
}

func Load() *Config {
    return &Config{
        DBType:     getEnv("DB_TYPE", "mysql"),
        DBHost:     getEnv("DB_HOST", "localhost"),
        DBPort:     getEnvAsInt("DB_PORT", 3306),
        DBUser:     getEnv("DB_USER", "laundry_user"),
        DBPassword: getEnv("DB_PASSWORD", "password123"),
        DBName:     getEnv("DB_NAME", "laundry_db"),
    }
}

func getEnv(key, defaultValue string) string {
    if value := os.Getenv(key); value != "" {
        return value
    }
    return defaultValue
}

func getEnvAsInt(key string, defaultValue int) int {
    if value := os.Getenv(key); value != "" {
        if intValue, err := strconv.Atoi(value); err == nil {
            return intValue
        }
    }
    return defaultValue
}