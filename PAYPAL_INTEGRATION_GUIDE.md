# PayPal Sandbox Payment Gateway Setup - Complete Guide

## Overview
This EduLearn platform now has PayPal Sandbox integration for secure course purchases. Users can buy courses using their PayPal accounts, and funds are sent to the business account.

## PayPal Sandbox Credentials

### Business Account (Receiver)
- **Email**: sb-rem43u34772974@business.example.com
- **Password**: 6SK3g!,Q
- **Business Account Dashboard**: https://www.sandbox.paypal.com/

### Developer Credentials (Backend)
- **Client ID**: Ab9lF9VcgF_rYgkABNqcfVyjIBwx_D5FwglpL7uyW3W3oz2RBNdGFmkZCryBbbEz4hp_5NcLbx4VZ7rv
- **Secret Key**: ED-CiL6SscXHfQmcEKFd0thizRk5RBPDpBIqsetC0ztjXANxmEYA_xsLwB6PdiEEQ4CA9Z3sw7CW88lV

## How It Works

### 1. Course Purchase Flow
```
User Clicks "Enroll Now" → PayPal Modal Opens
  ↓
Backend Creates PayPal Order (/api/payment/initiate)
  ↓
PayPal Button Rendered (Smart Payment Button)
  ↓
User Approves Payment on PayPal
  ↓
Backend Captures Order (/api/payment/verify)
  ↓
Payment Status Updated in Database
  ↓
User Gets Course Access
```

### 2. Price Conversion
- **Display Currency**: INR (Indian Rupees)
- **Transaction Currency**: USD (PayPal requirement)
- **Exchange Rate**: 1 USD = 84 INR (configurable in js/payment.js)
- **GST**: 18% applied to base price (INR amount)

Example:
- Course Price: ₹5000 (INR)
- GST (18%): ₹900
- Total: ₹5900 ≈ $70.24 USD

### 3. Funds Flow
```
User (PayPal Sandbox Account)
  → Approves Payment
  → Funds Sent to Business Account
  → sb-rem43u34772974@business.example.com Receives Funds
  → Transaction Recorded in Database
  → User Gets Course Access
```

## Testing Payment Gateway

### Step 1: Create Buyer Account (Optional)
1. Go to https://www.sandbox.paypal.com/
2. Log out if you see the business account
3. Create a new Personal/Buyer account for testing
4. Fund your buyer account with virtual money

### Step 2: Test a Transaction

#### On EduLearn Platform:
1. **Login** with any user account (demo: ajay@example.com / 12345)
2. Go to **Courses** → Click **"Enroll Now"** on any course
3. **Payment Modal Opens** with:
   - Course title and price (in INR)
   - GST amount (18%)
   - Total amount (₹ and USD conversion)
   - PayPal button
4. Click **"Pay with PayPal"** button
5. **You'll be redirected to PayPal** where you:
   - Log in with your buyer account
   - Review the transaction
   - Click **"Approve"** to complete payment
6. **Return to Platform** - success message shown
7. **Course Access Granted** - "Start Learning" button available

### Step 3: Verify Payment in Database

```sql
-- Check payment records
SELECT * FROM payments WHERE user_id = [user_id] ORDER BY created_at DESC;

-- Check if enrollment is updated to paid
SELECT * FROM enrollments WHERE user_id = [user_id];

-- Verify user can access course content
SELECT * FROM user_progress WHERE user_id = [user_id];
```

### Step 4: Monitor Funds in Business Account

1. Go to https://www.sandbox.paypal.com/
2. **Log in as Business Account**:
   - Email: sb-rem43u34772974@business.example.com
   - Password: 6SK3g!,Q
3. Go to **Activity** → **Transactions**
4. You'll see incoming payments from buyers

## Backend API Endpoints

### 1. Initiate Payment
```
POST /api/payment/initiate
Authorization: Bearer {token}
Content-Type: application/json

{
  "courseId": 1
}

Response:
{
  "status": "success",
  "data": {
    "paymentId": 123,
    "paypalOrderId": "5O190127TN364715T",
    "courseId": 1,
    "totalAmountUSD": "70.24",
    "baseAmountINR": 5900,
    "gstINR": 900,
    "totalAmountINR": 5900
  }
}
```

### 2. Verify Payment
```
POST /api/payment/verify
Authorization: Bearer {token}
Content-Type: application/json

{
  "paymentId": 123,
  "paypalOrderId": "5O190127TN364715T"
}

Response:
{
  "status": "success",
  "message": "Payment verified successfully",
  "data": {
    "transactionId": "45M85436LH8274321",
    "paymentStatus": "completed",
    "amount": "70.24",
    "currency": "USD",
    "payerEmail": "buyer@sandbox.paypal.com"
  }
}
```

### 3. Get Payment History
```
GET /api/payment/history
Authorization: Bearer {token}

Response:
{
  "status": "success",
  "data": [
    {
      "id": 123,
      "course_id": 1,
      "amount": "70.24",
      "status": "success",
      "transaction_id": "45M85436LH8274321",
      "gateway": "paypal",
      "created_at": "2025-05-01T10:30:00Z"
    }
  ]
}
```

## Important Notes

1. **Sandbox vs Production**
   - Current setup uses PayPal **Sandbox** (testing environment)
   - To go live, update credentials with Production keys
   - No real money transfers in sandbox

2. **Testing Accounts**
   - Business Account: sb-rem43u34772974@business.example.com
   - Create multiple buyer accounts to test different scenarios
   - All transactions are virtual in sandbox

3. **Currency Support**
   - PayPal Sandbox only supports major currencies (USD, EUR, etc.)
   - INR display is for user reference only
   - Actual charge is in USD at configured exchange rate

4. **Database Fields**
   - `payments.gateway`: Stores 'paypal' as payment provider
   - `payments.gateway_order_id`: PayPal Order ID for reference
   - `payments.gateway_payment_id`: PayPal Payment ID after capture
   - `payments.currency`: Stores 'USD' (PayPal transaction currency)

5. **Exchange Rate**
   - Edit `js/payment.js` line 9: `const EXCHANGE_RATE = 84;`
   - Update based on current INR/USD rates
   - Used for display and conversion calculations

## Configuration Files

### Backend
- **Config**: `/config/paypal.js` - Contains PayPal credentials and client initialization
- **Routes**: `/routes/payment.js` - Payment API endpoints
- **Middleware**: JWT authentication required for all payment endpoints

### Frontend
- **Payment Module**: `/js/payment.js` - PayPal SDK integration and UI
- **Courses Page**: `/js/courses.js` - Enroll/Pay buttons
- **Styles**: `/css/modals.css` - Payment modal styling

## Troubleshooting

### Payment Modal Won't Open
- Check browser console for JavaScript errors
- Verify user is logged in
- Ensure user has valid token in localStorage

### PayPal Button Not Loading
- Check if PayPal SDK script loaded (see Network tab)
- Verify Client ID is correct in `js/payment.js`
- Check CORS settings on backend

### Payment Fails During Verification
- Check backend logs for PayPal API errors
- Verify credentials in `config/paypal.js`
- Ensure enrollment exists before payment

### Funds Not Appearing in Business Account
- Log into business account dashboard
- Check sandbox activity/transactions
- Verify payment status is "completed" in database

## Support & Documentation

- **PayPal Developer**: https://developer.paypal.com/
- **Sandbox Testing**: https://www.sandbox.paypal.com/
- **API Reference**: https://developer.paypal.com/docs/api/orders/v2/

## Next Steps

1. **Testing**: Use the provided sandbox accounts to test transactions
2. **Verification**: Check database records to confirm payment data
3. **Going Live**: Replace sandbox credentials with production keys when ready
4. **Security**: Ensure HTTPS is used in production
5. **Compliance**: Follow PayPal's terms and payment processing regulations
