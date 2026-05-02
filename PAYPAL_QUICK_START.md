# PayPal Sandbox Payment Gateway - Quick Start & Testing Guide

## 🚀 Quick Start

### 1. Start the Server
```bash
cd d:\Clg\pbl\Course_Learning_Platform\EduLearn-Backend
npm install  # Already done
npm start    # Start server on http://localhost:5000
```

### 2. Login to Platform
- **URL**: http://localhost:5000
- **Demo Account**: 
  - Email: `ajay@example.com`
  - Password: `12345`

### 3. Purchase a Course
1. Go to **Courses** tab
2. Click **"Enroll Now"** on any course
3. Click **"Pay Now"** when ready
4. Click **"Pay with PayPal"** button
5. You'll be redirected to PayPal Sandbox

### 4. Complete Payment
- Login to **buyer account** (create one if needed)
- Review transaction details
- Click **"Approve"** or **"Pay Now"**
- Return to platform for success message

---

## 💼 PayPal Sandbox Accounts

### Business Account (Receiver of Funds)
```
Account Type: Business
Email:        sb-rem43u34772974@business.example.com
Password:     6SK3g!,Q
Dashboard:    https://www.sandbox.paypal.com/
```

**Use this to:**
- Check incoming payments
- View transaction history
- Manage business account

### Create Buyer Account for Testing
1. Go https://www.sandbox.paypal.com/
2. Sign out of business account
3. Click "Create Buyer Account"
4. Fill in test details
5. Add test funds (sandbox allows virtual money)
6. Use this account when making purchases

---

## 🔍 Test Scenarios

### Scenario 1: Successful Payment ✅
1. Login as student
2. Browse courses, click "Enroll Now"
3. In payment modal, note the course and amounts
4. Click "Pay with PayPal"
5. Approve payment (use buyer account)
6. See success message with transaction ID
7. Course appears in "My Courses"
8. ✅ **Expected**: Payment completed successfully

### Scenario 2: Cancel Payment
1. Enroll in course
2. Click "Pay Now"
3. On PayPal page, click "Cancel"
4. Return to platform
5. ✅ **Expected**: Modal shows "Payment cancelled" message

### Scenario 3: Verify in Database
```sql
-- After payment, check these tables:
SELECT * FROM payments WHERE status = 'success';
SELECT * FROM enrollments WHERE payment_status = 'completed';
SELECT * FROM user_progress WHERE user_id = 1;
```

---

## 📱 Payment Modal Breakdown

When user clicks "Pay Now":

```
┌─────────────────────────────────────────┐
│  💳 Complete Payment                  ✕ │
├─────────────────────────────────────────┤
│                                          │
│  📋 Payment Summary                     │
│                                          │
│  Course: Advanced Python         ────────│
│  Base Price: ₹5000               ────────│
│  GST (18%): ₹900                 ────────│
│  ─────────────────────────────────────────│
│  Total: ₹5900 ≈ $70.24 USD      ────────│
│                                          │
│  [PayPal Logo] PayPal Sandbox    ────────│
│                                          │
│  ┌─────────────────────────────────────┐│
│  │  ☑ Pay with PayPal      ← Click   ││
│  └─────────────────────────────────────┘│
│                                          │
│  [Cancel Payment]                        │
└─────────────────────────────────────────┘
```

---

## 🎯 Important Points

### Currency Conversion
- **Display**: INR (Indian Rupees)
- **PayPal**: USD (US Dollars)
- **Rate**: 1 USD = 84 INR (configurable)
- **Formula**: INR Amount / 84 = USD Amount

### Price Breakdown Example
```
Course Price:     ₹5000
GST (18%):        ₹900
─────────────────────
Total in INR:     ₹5900
─────────────────────
Convert to USD:   ₹5900 ÷ 84 = $70.24
```

### Real Money Transfer
✅ **In Sandbox**:
- Uses test/virtual money
- No real credit cards
- No actual fund transfers
- Free to test unlimited times

⚠️ **What changes for Production**:
- Replace credentials with production keys
- Real credit cards required
- Actual money transfers
- Real PayPal business account

---

## 🔧 Key Files to Remember

| File | Purpose |
|------|---------|
| `config/paypal.js` | PayPal credentials & client setup |
| `routes/payment.js` | Backend payment API (create/capture orders) |
| `js/payment.js` | Frontend PayPal button & modal UI |
| `js/courses.js` | Enroll button that triggers payment |
| `API_DOCUMENTATION.md` | API endpoint documentation |

---

## 📊 Database Connection

When testing, ensure MySQL is running:

```bash
# Windows - MySQL Service
net start MySQL80  # or your MySQL version

# Check connection
mysql -h localhost -u root -p
use edu_learn;
SELECT * FROM payments LIMIT 5;
```

---

## 🐛 Troubleshooting

### PayPal Button Not Showing
```javascript
// Open browser console (F12)
// Check for errors like:
- "Failed to load PayPal SDK"
- "window.paypal is undefined"
- CORS errors

// Solution:
- Check internet connection
- Verify Client ID in js/payment.js
- Clear browser cache
```

### Payment Modal Not Opening
```javascript
// Ensure:
- User is logged in (token in localStorage)
- Course exists
- Enrollment created first
// Check: console for errors (F12)
```

### Transaction Not Captured
```bash
# Check backend logs for:
- "PayPal order creation failed"
- "PayPal order capture failed"
- Network/connection errors

# Verify credentials in config/paypal.js are correct
```

### Funds Not Showing in Business Account
```
1. Log into business account: sb-rem43u34772974@business.example.com
2. Go to Activity → Recent Transactions
3. Should show incoming payments with timestamp
4. Wait 5-10 seconds for update (sandbox can be slow)
```

---

## ✅ Verification Checklist

After setup, verify:

- [ ] PayPal SDK loads (no console errors)
- [ ] Payment modal opens when clicking "Pay Now"
- [ ] Modal shows correct course name & amounts
- [ ] PayPal button appears and is clickable
- [ ] Clicking button redirects to PayPal sandbox
- [ ] Can login with buyer account and approve
- [ ] After approval, success message appears
- [ ] Transaction ID is displayed
- [ ] Course appears in "My Courses" tab
- [ ] Database has payment record
- [ ] Business account shows incoming payment

---

## 🔐 Security Notes

✅ **Implemented:**
- JWT token required for payments
- Payment ID verified against user ID
- Transaction ID from PayPal stored
- Database records match API responses

⚠️ **For Production:**
- Use HTTPS only (not HTTP)
- Use production PayPal credentials
- Implement webhook validation
- Add fraud detection
- Set up proper logging
- Implement rate limiting
- Use environment variables for secrets

---

## 📞 Support Resources

- **PayPal Developer**: https://developer.paypal.com/
- **Sandbox Dashboard**: https://www.sandbox.paypal.com/
- **API Documentation**: https://developer.paypal.com/docs/api/
- **Test Card Numbers**: https://developer.paypal.com/docs/platforms/troubleshoot/

---

**Ready to Test?** 🚀

```bash
# 1. Start server
npm start

# 2. Open browser
http://localhost:5000

# 3. Login
Email: ajay@example.com
Password: 12345

# 4. Go to Courses → Click "Enroll Now" → "Pay Now"
# 5. Complete payment flow in PayPal Sandbox
# 6. Verify success!
```

For detailed information, see **PAYPAL_INTEGRATION_GUIDE.md**
