# Testing Checklist for Ivory Rent a Car Updates

## 1. Admin Login Success/Failure Banner

### Test Admin Login Success:
1. Navigate to `/admin/login`
2. Enter correct credentials (from `.env`: ADMIN_USERNAME, ADMIN_PASSWORD)
3. **Expected**: Green success banner appears with "Login successful"
4. **Expected**: Banner disappears after 3 seconds OR when typing starts
5. **Expected**: Redirects to `/admin` dashboard
6. **Expected**: JWT token stored in localStorage

### Test Admin Login Failure:
1. Navigate to `/admin/login`
2. Enter incorrect credentials
3. **Expected**: Red error banner appears with "Invalid username or password"
4. **Expected**: Banner disappears after 3 seconds OR when typing starts
5. **Expected**: No redirect, stays on login page
6. **Expected**: No token in localStorage

## 2. Booking Validation Edge Cases

### Test Frontend Validation:
1. Navigate to `/booking`
2. Try submitting empty form
   - **Expected**: Red error banner, inline validation errors under each required field
3. Test each field:
   - **fullName**: Try "ab" (less than 3 chars) → Should show error
   - **phone**: Try "123" (too short) → Should show error
   - **phone**: Try "0771234567" or "+94771234567" → Should accept
   - **email**: Try "invalid" → Should show error
   - **pickupDate**: Try past date → Should show error
   - **dropoffDate**: Try date before pickupDate → Should show error
   - **notes**: Type 501 characters → Should show error at 500 limit
4. **Expected**: Submit button disabled when form is invalid
5. **Expected**: Submit button enabled when all validations pass

### Test Backend Validation:
1. Use Postman/curl to POST invalid data to `/api/bookings`
2. **Expected**: Returns 400 with `{ success: false, message: "Validation error", details: [...] }`
3. Test same validation rules as frontend

### Test Successful Booking:
1. Fill form with valid data
2. Submit
3. **Expected**: Green success banner appears
4. **Expected**: Form resets
5. **Expected**: Success toast notification
6. **Expected**: In mock mode, simulates success

## 3. Currency Changes Affecting All Prices

### Test Currency Selector:
1. Check navbar has currency dropdown (LKR, USD, EUR, GBP)
2. Default should be LKR
3. Change currency to USD
   - **Expected**: All prices update immediately across:
     - Fleet cards on home page
     - Fleet listing page
     - Vehicle details page
     - Rates page
4. Change to EUR → Prices update
5. Change to GBP → Prices update
6. Change back to LKR → Prices return to original

### Test Price Display:
1. Navigate to `/vehicle-fleet`
2. Note prices in LKR (e.g., Rs.45,000/day)
3. Change to USD
   - **Expected**: Prices show as $150/day (45000/300)
4. Change to EUR
   - **Expected**: Prices show as €136.36/day (45000/330)
5. Change to GBP
   - **Expected**: Prices show as £118.42/day (45000/380)

### Test Currency Persistence:
1. Select USD
2. Refresh page
3. **Expected**: Currency remains USD (stored in localStorage)
4. Open in new tab
5. **Expected**: Currency persists across tabs

## 4. Services Display

### Test Services on Home Page:
1. Navigate to `/`
2. Scroll to Services section
3. **Expected**: See exactly 4 services:
   - Wedding Rentals
   - Chauffeur Service
   - Airport Dropoff & Pickup
   - Car Rentals
4. **Expected**: Each has appropriate icon and description

### Test Services Page:
1. Navigate to `/services`
2. **Expected**: Same 4 services displayed
3. **Expected**: Each service has mock image

## 5. Top Header Bar Removal

1. Check all public pages
2. **Expected**: No thin top header bar
3. **Expected**: Only main navbar visible
4. **Expected**: Navbar includes currency selector

## 6. Mock Mode Testing

1. Set `VITE_USE_MOCK=true` in `.env`
2. Start client: `npm run dev` (in client folder)
3. **Expected**: App works without backend
4. **Expected**: Mock vehicles and services load
5. **Expected**: Booking form works (simulates success)

## 7. Backend Mode Testing

1. Set `VITE_USE_MOCK=false` or remove from `.env`
2. Ensure backend is running: `npm run dev` (in server folder)
3. **Expected**: Real API calls made
4. **Expected**: Admin login uses real credentials from `.env`
5. **Expected**: Bookings saved to database

## Quick Test Commands

```bash
# Start backend (from server folder)
cd server
npm run dev

# Start frontend (from client folder, in new terminal)
cd client
npm run dev

# Seed database (from server folder)
cd server
npm run seed
```

## Notes

- All vehicle prices in database/mock should be in LKR
- Currency conversion happens on display only
- Mock images are placeholders - replace with actual images later
- Admin credentials are in `.env` file (ADMIN_USERNAME, ADMIN_PASSWORD)

