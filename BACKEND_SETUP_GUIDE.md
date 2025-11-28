# Backend Setup Guide for Dashboard Stats API

The frontend dashboard now fetches data from: `http://localhost:8080/api/dashboard/stats`

## Backend Required Files

### 1. DashboardController.java
**Location:** `src/main/java/com/carrental/controller/DashboardController.java`

```java
package com.carrental.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.carrental.service.DashboardService;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        Map<String, Object> stats = dashboardService.getStats();
        return ResponseEntity.ok(stats);
    }
}
```

### 2. DashboardService.java
**Location:** `src/main/java/com/carrental/service/DashboardService.java`

```java
package com.carrental.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.carrental.repository.CarRepository;
import com.carrental.repository.BookingRepository;
import com.carrental.repository.UserRepository;
import java.util.HashMap;
import java.util.Map;

@Service
public class DashboardService {

    @Autowired
    private CarRepository carRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private UserRepository userRepository;

    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        
        // Count available cars (status = "available")
        stats.put("availableCars", carRepository.countByStatus("available"));
        
        // Count active bookings (status = "active" or "confirmed")
        stats.put("activeBookings", bookingRepository.countByStatus("active"));
        
        // Count total registered users
        stats.put("registeredUsers", userRepository.count());
        
        // Calculate total revenue from completed bookings
        stats.put("revenue", calculateTotalRevenue());
        
        return stats;
    }

    private long calculateTotalRevenue() {
        Long revenue = bookingRepository.sumRevenueByStatus("completed");
        return revenue != null ? revenue : 0;
    }
}
```

### 3. Add These Repository Methods

**In CarRepository.java:**
```java
Long countByStatus(String status);
```

**In BookingRepository.java:**
```java
Long countByStatus(String status);

@Query("SELECT COALESCE(SUM(b.totalPrice), 0) FROM Booking b WHERE b.status = :status")
Long sumRevenueByStatus(@Param("status") String status);
```

**In UserRepository.java:**
```java
// count() method already exists by default
```

---

## Expected Response Format

The API should return JSON like this:

```json
{
  "availableCars": 42,
  "activeBookings": 18,
  "registeredUsers": 120,
  "revenue": 580000
}
```

## Frontend Changes Made ✅

1. **Dashboard.jsx** - Now fetches real data using `useEffect` and `fetch()`
2. **Login.jsx** - Enhanced with better UX (loading state, error handling)
3. **App.css** - Updated styling for login page with:
   - Icon support
   - Error message styling
   - Better focus states
   - Gradient buttons
   - Loading state for button

---

## Testing

1. Start your backend on `http://localhost:8080`
2. Make sure the database has:
   - Cars with status "available"
   - Bookings with status "active" and "completed"
   - Users in the database
3. Start your frontend (port 3000)
4. Login and check the Dashboard - data should load dynamically!
