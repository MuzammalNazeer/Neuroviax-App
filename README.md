# 📱 Neuroviax AI — Enterprise Mobile & ERP Ecosystem

An autonomous AI-powered **React Native (Expo SDK 58 + TypeScript)** mobile & web application backed by a dedicated **Node.js / Express REST API**, **MongoDB Database**, **Google Gemini AI**, **Stripe Payments**, and **Firebase Google SSO**.

> **Note**: This repository contains the complete **React Native (Expo) Mobile/Web App** and its supporting **Node.js / Express Backend API**.

---

## ✨ Key Features & User Flow

### 1. Onboarding & Entry Flow
```text
Splash Screen ──▶ Welcome Screen ──▶ Onboarding (3 Pillars) ──▶ Onboarding Complete ──▶ Login / Register
```
- **Splash Screen**: Animated Cyber Emerald neural loader & auth session check.
- **Welcome Screen**: Live system status indicator, 3 core pillars showcase, and Sign In / Register actions.
- **Onboarding Carousel**:
  1. **Business Intelligence** — Predictive telemetry, executive analytics & demand forecasts.
  2. **AI Automation** — Self-regulating neural ERP loops & automated procurement.
  3. **Business Management** — Unified inventory, multi-channel orders, cash flow & logistics.
- **Onboarding Complete**: Summary of initialized enterprise modules and launch CTAs.

### 2. Real Authentication, OTP & Password Recovery
- **Register Business**: Creates real User, Business Workspace, and Main Branch in MongoDB after **6-digit email OTP verification** (`VerifyOTPScreen`).
- **Account Verification**: Animated provisioning checklist (`AccountVerificationScreen`) confirming identity, workspace, and AI telemetry sync.
- **Sign In**: Email/Password authentication verified with `bcryptjs` + JWT tokens, plus **Continue with Google** (Firebase Web SDK popup + built-in Google Account Chooser).
- **Forgot / Reset Password**: End-to-end recovery flow (`ForgotPassword` ➔ 6-digit `VerifyOTP` ➔ `ResetPassword`) updating hashed credentials in MongoDB.

### 3. Enterprise ERP, AI/ML & Super Admin Cockpit
- **Executive Dashboard & Overviews**: Real-time KPIs, **Business Overview**, **Branch Overview**, **KPI Analytics**, **Sales Overview**, **Profit & Loss Overview**, and **Notifications Center**.
- **Products & Catalog Management (15 Screens)**: Products Dashboard, Product Listing, Add/Edit Product, Product Details, Image Gallery, Categories (List/Add/Edit), SKU Management, Barcode Management & Scanner, Pricing, Variants, and Product History.
- **Inventory Management (15 Screens)**: Inventory Dashboard, Stock Overview, Stock Details, Movements, Adjustments, Add/Remove Stock, Stock Transfer, Branch Stock, Low Stock & Out-of-Stock Alerts, Stock Replenishment, Batch Tracking, Inventory Audit, and Physical Stock Count.
- **POS & Sales Management (21 Screens)**: POS Dashboard, Product Search, Category Selection, POS Barcode Scanner, Shopping Cart, Edit Cart Item, Apply Discount, Tax Configuration, Customer Selection, Checkout, Payment Selection & Processing, Order Confirmation, Digital Receipt, Sales Dashboard, Sales Orders & Details, Status Tracking, Cancel Order, Return & Refund, and Sales History.
- **Purchase & Procurement (10 Screens)**: Procurement Dashboard, Purchase Orders, Create/Edit/Details PO, Supplier Selection, Goods Receiving (GRN), Purchase Invoice, Purchase History, and Procurement Analytics.
- **Payments & Finance (16 Screens)**: Finance Dashboard, Payments Dashboard, Payment Transactions & Details, Payment Methods, Cash Management, Bank Accounts & Transactions, Payment Reconciliation, Expense Dashboard, Add/Details/Categories/History Expense, Cash Flow Overview, and Financial Summary.
- **Customers & CRM (11 Screens)**: CRM Dashboard, Customer Directory, Add/Edit/Details Customer, Customer Purchase History, Customer Lifetime Value (CLV), Customer Activity, Customer Segments, Customer Campaigns, and Customer Feedback.
- **Suppliers & Vendors (9 Screens)**: Supplier Dashboard, Supplier Directory, Add/Edit/Details Supplier, Supplier Performance, Supplier Purchase History, Supplier Payment History, and Supplier SLA Monitoring.
- **AI & Machine Learning Intelligence (20 Screens)**: AI Command Center, AI Assistants Directory, 6 Domain Copilots (Sales, Procurement, Inventory, Marketing, Support, Finance), AI Chatboard (`AICopilotScreen`), AI Conversation History, Demand Forecasting Dashboard, EOQ Calculator, Product Recommendations, Frequently Bought Together, Anomaly Detection & Fraud Shield, Cash Flow Prediction, Customer Segmentation & Persona Details, AI Recommendations Approval, and AI Action Execution History.
- **Reports & Analytics (9 Screens)**: Reports Dashboard, Sales Reports, Inventory Reports, Purchase Reports, Expense Reports, Profit & Loss Reports, Tax Reports, Financial Analytics, and Export Reports.
- **Team, Settings & Subscription (15 Screens)**: Team Dashboard, Team Members, Invite Team Member, Member Details, Roles & Permissions, Business Settings, Branch Settings, Profile Settings, Edit Profile, Security Settings, Change Password, Subscription Plans, Subscription Details, Billing History, and Payment & Billing Methods.
- **Super Admin Cockpit (`AdminDashboardScreen`)**: Live MongoDB platform metrics, pull-to-refresh, **Registered Users** directory, and **Enterprise Businesses** list.
- **AI & ML Engines**: Google Gemini Copilot, Hybrid Isolation Forest Anomaly Detection, K-Means Customer Segmentation (RFM), and Sentiment/Intent Analysis.
- **Integrations**: Shopify, WooCommerce, Stripe, and WhatsApp (with consistent `←` Back navigation across all screens).

---

## 🏗️ Complete Project Structure

```text
Neuroviax-App/
├── assets/                          # App icons, splash screen, adaptive icons
├── src/                             # 📱 React Native / Expo Application (TypeScript)
│   ├── theme/
│   │   ├── colors.ts                # Cyber Emerald theme & design tokens
│   │   └── responsive.ts            # Responsive layout & breakpoint utilities
│   ├── context/
│   │   └── AuthContext.tsx          # JWT sessions, Google SSO, OTP signup
│   ├── services/
│   │   ├── api.ts                   # REST client + safe response unwrapping & fallbacks
│   │   ├── firebase.ts              # Firebase Web SDK & Google Sign-In handler
│   │   └── mockData.ts              # Structured fallback datasets
│   ├── components/                  # Badge, Button, Card, Header, Input, StatCard
│   ├── utils/
│   │   └── alert.ts                 # Cross-platform alert helper
│   ├── navigation/
│   │   ├── RootNavigator.tsx        # Stack navigation (Splash -> Welcome -> Onboarding -> Auth -> MainTabs)
│   │   └── MainTabNavigator.tsx     # Bottom tabs (Dashboard, AI Copilot, Insights, Orders, Inventory)
│   └── screens/
│       ├── SplashScreen.tsx             # Animated Neural Splash Screen
│       ├── WelcomeScreen.tsx            # Executive Welcome Entry Screen
│       ├── OnboardingScreen.tsx         # 3-Slide Carousel (BI, AI Automation, Business Management)
│       ├── OnboardingCompleteScreen.tsx # Post-Onboarding Summary & Launch Screen
│       ├── auth/
│       │   ├── LoginScreen.tsx              # Real Login + Google SSO
│       │   ├── RegisterScreen.tsx           # Business Registration + OTP Trigger
│       │   ├── VerifyOTPScreen.tsx          # 6-Digit OTP Verification (Signup & Recovery)
│       │   ├── AccountVerificationScreen.tsx# Workspace & Identity Verification Summary
│       │   ├── ForgotPasswordScreen.tsx     # Password Recovery Code Dispatch
│       │   └── ResetPasswordScreen.tsx      # Verified New Password Update
│       └── main/
│           ├── DashboardScreen.tsx          # Main Dashboard, KPIs, AI Assistants & Module Hubs
│           ├── BusinessOverviewScreen.tsx   # Enterprise Business Overview & Department Health
│           ├── BranchOverviewScreen.tsx     # Multi-Branch & Warehouse Node Overview
│           ├── KPIAnalyticsScreen.tsx       # Executive KPI Targets & Performance Telemetry
│           ├── SalesOverviewScreen.tsx      # Channel Revenue & Category Performance
│           ├── ProfitLossScreen.tsx         # P&L Statement Breakdown & Net Margin
│           ├── AICopilotScreen.tsx          # ChatGPT-style Business AI Copilot
│           ├── AIInsightsScreen.tsx         # Demand, Cash Flow, Anomaly, RFM Segments
│           ├── OrdersScreen.tsx             # Sales Orders List, Filter Tabs & Detail Modal
│           ├── ProductsScreen.tsx           # Products Dashboard & Catalog Hub
│           ├── InventoryScreen.tsx          # Inventory Dashboard & Warehouse Operations Hub
│           ├── FinanceScreen.tsx            # Inflow/Outflow Runway & Expenses
│           ├── CustomersScreen.tsx          # Customer CRM & RFM Segments
│           ├── SuppliersScreen.tsx          # Vendor Lead-Time & Reliability Ratings
│           ├── ReportsScreen.tsx            # Audited BI Reports & Exports
│           ├── TeamScreen.tsx               # Team RBAC & Invitations
│           ├── IntegrationsScreen.tsx       # Shopify, WooCommerce, Stripe, WhatsApp
│           ├── SubscriptionScreen.tsx       # Starter, Pro, Enterprise Tiers
│           ├── NotificationsScreen.tsx      # Notifications Center (Live Autonomous Signals)
│           ├── ProfileScreen.tsx            # Settings, Biometric Toggle & API URL
│           └── AdminDashboardScreen.tsx     # Live Super Admin Cockpit (Users & Businesses)
│       ├── products/                        # 📦 14 Dedicated Products & Catalog Screens
│       │   └── (ProductListing, Add/EditProduct, ProductDetails, ProductImageGallery,
│       │        ProductCategories, Add/EditCategory, SKUManagement, BarcodeManagement,
│       │        BarcodeScanner, ProductPricing, ProductVariants, ProductHistory)
│       ├── inventory/                       # 🏭 14 Dedicated Inventory Management Screens
│       │   └── (StockOverview, StockDetails, StockMovements, StockAdjustment, Add/RemoveStock,
│       │        StockTransfer, BranchStockManagement, LowStockAlerts, OutOfStockProducts,
│       │        StockReplenishment, BatchTracking, InventoryAudit, PhysicalStockCount)
│       ├── pos/                             # 🛒 20 Dedicated POS & Sales Management Screens
│       │   └── (POSDashboard, POSProductSearch, POSCategorySelection, POSBarcodeScanner,
│       │        ShoppingCart, EditCartItem, ApplyDiscount, TaxConfiguration, CustomerSelection,
│       │        Checkout, PaymentSelection, PaymentProcessing, OrderConfirmation, DigitalReceipt,
│       │        SalesDashboard, SalesOrderDetails, OrderStatusTracking, CancelOrder, ReturnRefund, SalesHistory)
│       ├── procurement/                     # 🚚 10 Dedicated Purchase & Procurement Screens
│       │   └── (ProcurementDashboard, PurchaseOrders, Create/Edit/DetailsPurchaseOrder,
│       │        SupplierSelection, GoodsReceiving, PurchaseInvoice, PurchaseHistory, ProcurementAnalytics)
│       ├── finance/                         # 💳 15 Dedicated Payments & Finance Screens
│       │   └── (PaymentsDashboard, PaymentTransactions, PaymentDetails, PaymentMethods,
│       │        CashManagement, BankAccounts, BankTransactions, PaymentReconciliation,
│       │        ExpenseDashboard, AddExpense, ExpenseDetails, ExpenseCategories,
│       │        ExpenseHistory, CashFlowOverview, FinancialSummary)
│       ├── crm/                             # 👥 10 Dedicated Customers & CRM Screens
│       │   └── (CustomerDirectory, Add/Edit/DetailsCustomer, CustomerPurchaseHistory,
│       │        CustomerLifetimeValue, CustomerActivity, CustomerSegments,
│       │        CustomerCampaigns, CustomerFeedback)
│       ├── suppliers/                       # 🏢 8 Dedicated Suppliers & Vendors Screens
│       │   └── (SupplierDirectory, Add/Edit/DetailsSupplier, SupplierPerformance,
│       │        SupplierPurchaseHistory, SupplierPaymentHistory, SupplierSLAMonitoring)
│       ├── ai/                              # 🤖 19 Dedicated AI & ML Intelligence Screens + DomainCopilotView
│       │   └── (AICommandCenter, AIAssistantsDirectory, Sales/Procurement/Inventory/Marketing/
│       │        Support/FinanceCopilot, AIConversationHistory, DemandForecasting, EOQCalculator,
│       │        ProductRecommendations, FrequentlyBoughtTogether, AnomalyDetection,
│       │        CashFlowPrediction, AISegmentation, CustomerPersonaDetails,
│       │        AIRecommendationsApproval, AIActionHistory)
│       ├── reports/                         # 📊 8 Dedicated Reports & Analytics Screens + ReportTemplateView
│       │   └── (SalesReports, InventoryReports, PurchaseReports, ExpenseReports,
│       │        ProfitLossReports, TaxReports, FinancialAnalytics, ExportReports)
│       └── settings/                        # ⚙️ 12 Dedicated Team, Settings & Subscription Screens
│           └── (TeamMembers, InviteTeamMember, MemberDetails, RolesPermissions,
│                BusinessSettings, BranchSettings, EditProfile, SecuritySettings,
│                ChangePassword, SubscriptionDetails, BillingHistory, BillingMethods)
├── backend/                         # 🚀 Node.js / Express API & MongoDB Service
│   ├── config/                      # MongoDB connection & Passport OAuth config
│   ├── controllers/                 # Auth, Admin, AI, Gemini, Orders, Products, Payments, etc.
│   ├── middleware/                  # JWT Auth, Super Admin RBAC, Error Handlers
│   ├── models/                      # 18 Mongoose schemas (User, Business, Branch, Order, Product,
│   │                                # Inventory, Customer, Supplier, Payment, Expense, Report,
│   │                                # Subscription, SubscriptionPlan, Notification, Integration,
│   │                                # OtpVerification, AIRecommendation, AuditLog)
│   ├── routes/                      # 21 Express REST route modules
│   ├── seed/                        # Database seed generator
│   ├── utils/                       # Email sender, JWT token generator, asyncHandler
│   ├── .env.example                 # Environment variables template
│   ├── package.json                 # Backend dependencies & scripts
│   └── server.js                    # Express server entry (Port 5000)
├── App.tsx                          # Root Entry + Global Web Focus-Outline Reset
├── app.json                         # Expo Configuration
├── google-services.json             # Firebase Android Configuration
├── index.ts                         # registerRootComponent
├── Neuroviax_API.postman_collection.json # Postman API collection
├── package.json                     # Frontend scripts & dependencies
└── tsconfig.json                    # TypeScript Configuration
```

---

## 🛠️ Prerequisites

- **Node.js** (v18+ recommended)
- **npm**
- **MongoDB** running locally on `127.0.0.1:27017` *(or configured in `backend/.env` using `backend/.env.example`)*
- **Expo Go** app (optional, for testing on physical iOS/Android devices)

---

## 🚀 How to Install & Run

### 1. Configure Environment (Backend)
Copy `backend/.env.example` to `backend/.env` and set your keys (`MONGO_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `GEMINI_API_KEY`, `STRIPE_SECRET_KEY`, `SMTP_*` if needed).

### 2. Install Dependencies
```bash
# Install frontend dependencies (root folder)
npm install

# Install backend dependencies
npm --prefix backend install
```

### 3. Start the Backend API Server (Port `5000`)
```bash
# Production / standard start:
npm run backend

# Or development watch mode (nodemon):
npm run backend:dev

# Optional — seed initial data:
npm run backend:seed
```
- **API Base URL**: `http://localhost:5000`
- **Health Check**: `GET http://localhost:5000/`

### 4. Start the Frontend App (Port `8081`)
```bash
# Start Metro Bundler (interactive CLI):
npm start

# Or launch Web Preview directly:
npm run web
```
- **Web Preview**: Open [http://localhost:8081](http://localhost:8081) in your browser.
- **Android Emulator**: Press `a` in the Expo terminal (or run `npm run android`).
- **iOS Simulator**: Press `i` in the Expo terminal (or run `npm run ios`).
- **Physical Device**: Scan the QR code using **Expo Go**.

---

## 🔌 Core Backend API Endpoints

| Module | Endpoint | Description |
| :--- | :--- | :--- |
| **Auth** | `POST /api/auth/register-send-otp` | Dispatch 6-digit email verification OTP |
| **Auth** | `POST /api/auth/register` | Verify OTP and create User, Business & Branch |
| **Auth** | `POST /api/auth/login` | Authenticate user and issue JWT tokens |
| **Auth** | `POST /api/auth/google` | Google SSO login & atomic workspace creation |
| **Auth** | `POST /api/auth/forgot-password` | Send 6-digit password reset OTP |
| **Auth** | `POST /api/auth/verify-otp` | Validate reset OTP and issue `resetToken` |
| **Auth** | `POST /api/auth/reset-password` | Update password with verified `resetToken` |
| **Admin** | `GET /api/admin/stats` | Live platform KPIs (Users, Businesses, Volume) |
| **Admin** | `GET /api/admin/users` | List all registered users & workspace roles |
| **Admin** | `GET /api/admin/businesses` | List all registered enterprise businesses |
| **AI / ML** | `/api/ai`, `/api/gemini`, `/api/anomalies`, `/api/customer-segmentation`, `/api/sentiment` | Gemini Copilot, Isolation Forest, K-Means RFM & Sentiment |
| **ERP** | `/api/orders`, `/api/products`, `/api/inventory`, `/api/customers`, `/api/suppliers`, `/api/expenses`, `/api/payments`, `/api/reports` | Core ERP & financial operations |

---

## 🧪 Verification & Tests

- **Frontend TypeScript Check**:
  ```bash
  npx tsc --noEmit
  ```
- **Backend ML/Billing Tests** (inside `backend/`):
  - `node backend/test_hybrid_anomaly.js`
  - `node backend/test_isolation_forest.js`
  - `node backend/test_kmeans_segmentation.js`
  - `node backend/test_subscription_system.js`
