import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Onboarding & Splash
import { SplashScreen } from '../screens/SplashScreen';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { OnboardingCompleteScreen } from '../screens/OnboardingCompleteScreen';

// Auth Screens
import { LoginScreen } from '../screens/auth/LoginScreen';
import { RegisterScreen } from '../screens/auth/RegisterScreen';
import { ForgotPasswordScreen } from '../screens/auth/ForgotPasswordScreen';
import { VerifyOTPScreen } from '../screens/auth/VerifyOTPScreen';
import { AccountVerificationScreen } from '../screens/auth/AccountVerificationScreen';
import { ResetPasswordScreen } from '../screens/auth/ResetPasswordScreen';

// Main Tabs
import { MainTabNavigator } from './MainTabNavigator';

// Feature Screens
import { AICopilotScreen } from '../screens/main/AICopilotScreen';
import { AIInsightsScreen } from '../screens/main/AIInsightsScreen';
import { OrdersScreen } from '../screens/main/OrdersScreen';
import { InventoryScreen } from '../screens/main/InventoryScreen';
import { ProductsScreen } from '../screens/main/ProductsScreen';
import { CustomersScreen } from '../screens/main/CustomersScreen';
import { SuppliersScreen } from '../screens/main/SuppliersScreen';
import { FinanceScreen } from '../screens/main/FinanceScreen';
import { ReportsScreen } from '../screens/main/ReportsScreen';
import { TeamScreen } from '../screens/main/TeamScreen';
import { IntegrationsScreen } from '../screens/main/IntegrationsScreen';
import { SubscriptionScreen } from '../screens/main/SubscriptionScreen';
import { NotificationsScreen } from '../screens/main/NotificationsScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';
import { AdminDashboardScreen } from '../screens/main/AdminDashboardScreen';
import { BusinessOverviewScreen } from '../screens/main/BusinessOverviewScreen';
import { BranchOverviewScreen } from '../screens/main/BranchOverviewScreen';
import { KPIAnalyticsScreen } from '../screens/main/KPIAnalyticsScreen';
import { SalesOverviewScreen } from '../screens/main/SalesOverviewScreen';
import { ProfitLossScreen } from '../screens/main/ProfitLossScreen';

// Products & Catalog Screens
import { ProductListingScreen } from '../screens/products/ProductListingScreen';
import { AddProductScreen } from '../screens/products/AddProductScreen';
import { EditProductScreen } from '../screens/products/EditProductScreen';
import { ProductDetailsScreen } from '../screens/products/ProductDetailsScreen';
import { ProductImageGalleryScreen } from '../screens/products/ProductImageGalleryScreen';
import { ProductCategoriesScreen } from '../screens/products/ProductCategoriesScreen';
import { AddCategoryScreen } from '../screens/products/AddCategoryScreen';
import { EditCategoryScreen } from '../screens/products/EditCategoryScreen';
import { SKUManagementScreen } from '../screens/products/SKUManagementScreen';
import { BarcodeManagementScreen } from '../screens/products/BarcodeManagementScreen';
import { BarcodeScannerScreen } from '../screens/products/BarcodeScannerScreen';
import { ProductPricingScreen } from '../screens/products/ProductPricingScreen';
import { ProductVariantsScreen } from '../screens/products/ProductVariantsScreen';
import { ProductHistoryScreen } from '../screens/products/ProductHistoryScreen';

// Inventory Management Screens
import { StockOverviewScreen } from '../screens/inventory/StockOverviewScreen';
import { StockDetailsScreen } from '../screens/inventory/StockDetailsScreen';
import { StockMovementsScreen } from '../screens/inventory/StockMovementsScreen';
import { StockAdjustmentScreen } from '../screens/inventory/StockAdjustmentScreen';
import { AddStockScreen } from '../screens/inventory/AddStockScreen';
import { RemoveStockScreen } from '../screens/inventory/RemoveStockScreen';
import { StockTransferScreen } from '../screens/inventory/StockTransferScreen';
import { BranchStockManagementScreen } from '../screens/inventory/BranchStockManagementScreen';
import { LowStockAlertsScreen } from '../screens/inventory/LowStockAlertsScreen';
import { OutOfStockProductsScreen } from '../screens/inventory/OutOfStockProductsScreen';
import { StockReplenishmentScreen } from '../screens/inventory/StockReplenishmentScreen';
import { BatchTrackingScreen } from '../screens/inventory/BatchTrackingScreen';
import { InventoryAuditScreen } from '../screens/inventory/InventoryAuditScreen';
import { PhysicalStockCountScreen } from '../screens/inventory/PhysicalStockCountScreen';

// POS & Sales Management Screens
import { POSDashboardScreen } from '../screens/pos/POSDashboardScreen';
import { POSProductSearchScreen } from '../screens/pos/POSProductSearchScreen';
import { POSCategorySelectionScreen } from '../screens/pos/POSCategorySelectionScreen';
import { POSBarcodeScannerScreen } from '../screens/pos/POSBarcodeScannerScreen';
import { ShoppingCartScreen } from '../screens/pos/ShoppingCartScreen';
import { EditCartItemScreen } from '../screens/pos/EditCartItemScreen';
import { ApplyDiscountScreen } from '../screens/pos/ApplyDiscountScreen';
import { TaxConfigurationScreen } from '../screens/pos/TaxConfigurationScreen';
import { CustomerSelectionScreen } from '../screens/pos/CustomerSelectionScreen';
import { CheckoutScreen } from '../screens/pos/CheckoutScreen';
import { PaymentSelectionScreen } from '../screens/pos/PaymentSelectionScreen';
import { PaymentProcessingScreen } from '../screens/pos/PaymentProcessingScreen';
import { OrderConfirmationScreen } from '../screens/pos/OrderConfirmationScreen';
import { DigitalReceiptScreen } from '../screens/pos/DigitalReceiptScreen';
import { SalesDashboardScreen } from '../screens/pos/SalesDashboardScreen';
import { SalesOrderDetailsScreen } from '../screens/pos/SalesOrderDetailsScreen';
import { OrderStatusTrackingScreen } from '../screens/pos/OrderStatusTrackingScreen';
import { CancelOrderScreen } from '../screens/pos/CancelOrderScreen';
import { ReturnRefundScreen } from '../screens/pos/ReturnRefundScreen';
import { SalesHistoryScreen } from '../screens/pos/SalesHistoryScreen';

// Purchase & Procurement Screens
import { ProcurementDashboardScreen } from '../screens/procurement/ProcurementDashboardScreen';
import { PurchaseOrdersScreen } from '../screens/procurement/PurchaseOrdersScreen';
import { CreatePurchaseOrderScreen } from '../screens/procurement/CreatePurchaseOrderScreen';
import { PurchaseOrderDetailsScreen } from '../screens/procurement/PurchaseOrderDetailsScreen';
import { EditPurchaseOrderScreen } from '../screens/procurement/EditPurchaseOrderScreen';
import { SupplierSelectionScreen } from '../screens/procurement/SupplierSelectionScreen';
import { GoodsReceivingScreen } from '../screens/procurement/GoodsReceivingScreen';
import { PurchaseInvoiceScreen } from '../screens/procurement/PurchaseInvoiceScreen';
import { PurchaseHistoryScreen } from '../screens/procurement/PurchaseHistoryScreen';
import { ProcurementAnalyticsScreen } from '../screens/procurement/ProcurementAnalyticsScreen';

// Payments & Finance Screens
import { PaymentsDashboardScreen } from '../screens/finance/PaymentsDashboardScreen';
import { PaymentTransactionsScreen } from '../screens/finance/PaymentTransactionsScreen';
import { PaymentDetailsScreen } from '../screens/finance/PaymentDetailsScreen';
import { PaymentMethodsScreen } from '../screens/finance/PaymentMethodsScreen';
import { CashManagementScreen } from '../screens/finance/CashManagementScreen';
import { BankAccountsScreen } from '../screens/finance/BankAccountsScreen';
import { BankTransactionsScreen } from '../screens/finance/BankTransactionsScreen';
import { PaymentReconciliationScreen } from '../screens/finance/PaymentReconciliationScreen';
import { ExpenseDashboardScreen } from '../screens/finance/ExpenseDashboardScreen';
import { AddExpenseScreen } from '../screens/finance/AddExpenseScreen';
import { ExpenseDetailsScreen } from '../screens/finance/ExpenseDetailsScreen';
import { ExpenseCategoriesScreen } from '../screens/finance/ExpenseCategoriesScreen';
import { ExpenseHistoryScreen } from '../screens/finance/ExpenseHistoryScreen';
import { CashFlowOverviewScreen } from '../screens/finance/CashFlowOverviewScreen';
import { FinancialSummaryScreen } from '../screens/finance/FinancialSummaryScreen';

// Customers & CRM Screens
import { CustomerDirectoryScreen } from '../screens/crm/CustomerDirectoryScreen';
import { AddCustomerScreen } from '../screens/crm/AddCustomerScreen';
import { EditCustomerScreen } from '../screens/crm/EditCustomerScreen';
import { CustomerDetailsScreen } from '../screens/crm/CustomerDetailsScreen';
import { CustomerPurchaseHistoryScreen } from '../screens/crm/CustomerPurchaseHistoryScreen';
import { CustomerLifetimeValueScreen } from '../screens/crm/CustomerLifetimeValueScreen';
import { CustomerActivityScreen } from '../screens/crm/CustomerActivityScreen';
import { CustomerSegmentsScreen } from '../screens/crm/CustomerSegmentsScreen';
import { CustomerCampaignsScreen } from '../screens/crm/CustomerCampaignsScreen';
import { CustomerFeedbackScreen } from '../screens/crm/CustomerFeedbackScreen';

// Suppliers & Vendors Screens
import { SupplierDirectoryScreen } from '../screens/suppliers/SupplierDirectoryScreen';
import { AddSupplierScreen } from '../screens/suppliers/AddSupplierScreen';
import { EditSupplierScreen } from '../screens/suppliers/EditSupplierScreen';
import { SupplierDetailsScreen } from '../screens/suppliers/SupplierDetailsScreen';
import { SupplierPerformanceScreen } from '../screens/suppliers/SupplierPerformanceScreen';
import { SupplierPurchaseHistoryScreen } from '../screens/suppliers/SupplierPurchaseHistoryScreen';
import { SupplierPaymentHistoryScreen } from '../screens/suppliers/SupplierPaymentHistoryScreen';
import { SupplierSLAMonitoringScreen } from '../screens/suppliers/SupplierSLAMonitoringScreen';

// AI & ML Intelligence Screens
import { AICommandCenterScreen } from '../screens/ai/AICommandCenterScreen';
import { AIAssistantsDirectoryScreen } from '../screens/ai/AIAssistantsDirectoryScreen';
import { SalesCopilotScreen } from '../screens/ai/SalesCopilotScreen';
import { ProcurementCopilotScreen } from '../screens/ai/ProcurementCopilotScreen';
import { InventoryCopilotScreen } from '../screens/ai/InventoryCopilotScreen';
import { MarketingCopilotScreen } from '../screens/ai/MarketingCopilotScreen';
import { SupportCopilotScreen } from '../screens/ai/SupportCopilotScreen';
import { FinanceCopilotScreen } from '../screens/ai/FinanceCopilotScreen';
import { AIConversationHistoryScreen } from '../screens/ai/AIConversationHistoryScreen';
import { DemandForecastingScreen } from '../screens/ai/DemandForecastingScreen';
import { EOQCalculatorScreen } from '../screens/ai/EOQCalculatorScreen';
import { ProductRecommendationsScreen } from '../screens/ai/ProductRecommendationsScreen';
import { FrequentlyBoughtTogetherScreen } from '../screens/ai/FrequentlyBoughtTogetherScreen';
import { AnomalyDetectionScreen } from '../screens/ai/AnomalyDetectionScreen';
import { CashFlowPredictionScreen } from '../screens/ai/CashFlowPredictionScreen';
import { AISegmentationScreen } from '../screens/ai/AISegmentationScreen';
import { CustomerPersonaDetailsScreen } from '../screens/ai/CustomerPersonaDetailsScreen';
import { AIRecommendationsApprovalScreen } from '../screens/ai/AIRecommendationsApprovalScreen';
import { AIActionHistoryScreen } from '../screens/ai/AIActionHistoryScreen';

// Reports & Analytics Screens
import { SalesReportsScreen } from '../screens/reports/SalesReportsScreen';
import { InventoryReportsScreen } from '../screens/reports/InventoryReportsScreen';
import { PurchaseReportsScreen } from '../screens/reports/PurchaseReportsScreen';
import { ExpenseReportsScreen } from '../screens/reports/ExpenseReportsScreen';
import { ProfitLossReportsScreen } from '../screens/reports/ProfitLossReportsScreen';
import { TaxReportsScreen } from '../screens/reports/TaxReportsScreen';
import { FinancialAnalyticsScreen } from '../screens/reports/FinancialAnalyticsScreen';
import { ExportReportsScreen } from '../screens/reports/ExportReportsScreen';

// Team, Settings & Subscription Screens
import { TeamMembersScreen } from '../screens/settings/TeamMembersScreen';
import { InviteTeamMemberScreen } from '../screens/settings/InviteTeamMemberScreen';
import { MemberDetailsScreen } from '../screens/settings/MemberDetailsScreen';
import { RolesPermissionsScreen } from '../screens/settings/RolesPermissionsScreen';
import { BusinessSettingsScreen } from '../screens/settings/BusinessSettingsScreen';
import { BranchSettingsScreen } from '../screens/settings/BranchSettingsScreen';
import { EditProfileScreen } from '../screens/settings/EditProfileScreen';
import { SecuritySettingsScreen } from '../screens/settings/SecuritySettingsScreen';
import { ChangePasswordScreen } from '../screens/settings/ChangePasswordScreen';
import { SubscriptionDetailsScreen } from '../screens/settings/SubscriptionDetailsScreen';
import { BillingHistoryScreen } from '../screens/settings/BillingHistoryScreen';
import { BillingMethodsScreen } from '../screens/settings/BillingMethodsScreen';

const Stack = createNativeStackNavigator();

export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      {/* Starting Splash & Onboarding */}
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="OnboardingComplete" component={OnboardingCompleteScreen} />

      {/* Auth Flow */}
      <Stack.Screen name="Auth" component={LoginScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="VerifyOTP" component={VerifyOTPScreen} />
      <Stack.Screen name="AccountVerification" component={AccountVerificationScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />

      {/* Main Bottom Tabs */}
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />

      {/* Primary & Stack Features */}
      <Stack.Screen name="AICopilot" component={AICopilotScreen} />
      <Stack.Screen name="AIInsights" component={AIInsightsScreen} />
      <Stack.Screen name="Orders" component={OrdersScreen} />
      <Stack.Screen name="Inventory" component={InventoryScreen} />
      <Stack.Screen name="Products" component={ProductsScreen} />
      <Stack.Screen name="Customers" component={CustomersScreen} />
      <Stack.Screen name="Suppliers" component={SuppliersScreen} />
      <Stack.Screen name="Finance" component={FinanceScreen} />
      <Stack.Screen name="Reports" component={ReportsScreen} />
      <Stack.Screen name="Team" component={TeamScreen} />
      <Stack.Screen name="Integrations" component={IntegrationsScreen} />
      <Stack.Screen name="Subscription" component={SubscriptionScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
      <Stack.Screen name="BusinessOverview" component={BusinessOverviewScreen} />
      <Stack.Screen name="BranchOverview" component={BranchOverviewScreen} />
      <Stack.Screen name="KPIAnalytics" component={KPIAnalyticsScreen} />
      <Stack.Screen name="SalesOverview" component={SalesOverviewScreen} />
      <Stack.Screen name="ProfitLoss" component={ProfitLossScreen} />

      {/* Products & Catalog Management */}
      <Stack.Screen name="ProductListing" component={ProductListingScreen} />
      <Stack.Screen name="AddProduct" component={AddProductScreen} />
      <Stack.Screen name="EditProduct" component={EditProductScreen} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
      <Stack.Screen name="ProductImageGallery" component={ProductImageGalleryScreen} />
      <Stack.Screen name="ProductCategories" component={ProductCategoriesScreen} />
      <Stack.Screen name="AddCategory" component={AddCategoryScreen} />
      <Stack.Screen name="EditCategory" component={EditCategoryScreen} />
      <Stack.Screen name="SKUManagement" component={SKUManagementScreen} />
      <Stack.Screen name="BarcodeManagement" component={BarcodeManagementScreen} />
      <Stack.Screen name="BarcodeScanner" component={BarcodeScannerScreen} />
      <Stack.Screen name="ProductPricing" component={ProductPricingScreen} />
      <Stack.Screen name="ProductVariants" component={ProductVariantsScreen} />
      <Stack.Screen name="ProductHistory" component={ProductHistoryScreen} />

      {/* Inventory Management */}
      <Stack.Screen name="StockOverview" component={StockOverviewScreen} />
      <Stack.Screen name="StockDetails" component={StockDetailsScreen} />
      <Stack.Screen name="StockMovements" component={StockMovementsScreen} />
      <Stack.Screen name="StockAdjustment" component={StockAdjustmentScreen} />
      <Stack.Screen name="AddStock" component={AddStockScreen} />
      <Stack.Screen name="RemoveStock" component={RemoveStockScreen} />
      <Stack.Screen name="StockTransfer" component={StockTransferScreen} />
      <Stack.Screen name="BranchStockManagement" component={BranchStockManagementScreen} />
      <Stack.Screen name="LowStockAlerts" component={LowStockAlertsScreen} />
      <Stack.Screen name="OutOfStockProducts" component={OutOfStockProductsScreen} />
      <Stack.Screen name="StockReplenishment" component={StockReplenishmentScreen} />
      <Stack.Screen name="BatchTracking" component={BatchTrackingScreen} />
      <Stack.Screen name="InventoryAudit" component={InventoryAuditScreen} />
      <Stack.Screen name="PhysicalStockCount" component={PhysicalStockCountScreen} />

      {/* POS & Sales Management */}
      <Stack.Screen name="POSDashboard" component={POSDashboardScreen} />
      <Stack.Screen name="POSProductSearch" component={POSProductSearchScreen} />
      <Stack.Screen name="POSCategorySelection" component={POSCategorySelectionScreen} />
      <Stack.Screen name="POSBarcodeScanner" component={POSBarcodeScannerScreen} />
      <Stack.Screen name="ShoppingCart" component={ShoppingCartScreen} />
      <Stack.Screen name="EditCartItem" component={EditCartItemScreen} />
      <Stack.Screen name="ApplyDiscount" component={ApplyDiscountScreen} />
      <Stack.Screen name="TaxConfiguration" component={TaxConfigurationScreen} />
      <Stack.Screen name="CustomerSelection" component={CustomerSelectionScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="PaymentSelection" component={PaymentSelectionScreen} />
      <Stack.Screen name="PaymentProcessing" component={PaymentProcessingScreen} />
      <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
      <Stack.Screen name="DigitalReceipt" component={DigitalReceiptScreen} />
      <Stack.Screen name="SalesDashboard" component={SalesDashboardScreen} />
      <Stack.Screen name="SalesOrderDetails" component={SalesOrderDetailsScreen} />
      <Stack.Screen name="OrderStatusTracking" component={OrderStatusTrackingScreen} />
      <Stack.Screen name="CancelOrder" component={CancelOrderScreen} />
      <Stack.Screen name="ReturnRefund" component={ReturnRefundScreen} />
      <Stack.Screen name="SalesHistory" component={SalesHistoryScreen} />

      {/* Purchase & Procurement */}
      <Stack.Screen name="ProcurementDashboard" component={ProcurementDashboardScreen} />
      <Stack.Screen name="PurchaseOrders" component={PurchaseOrdersScreen} />
      <Stack.Screen name="CreatePurchaseOrder" component={CreatePurchaseOrderScreen} />
      <Stack.Screen name="PurchaseOrderDetails" component={PurchaseOrderDetailsScreen} />
      <Stack.Screen name="EditPurchaseOrder" component={EditPurchaseOrderScreen} />
      <Stack.Screen name="SupplierSelection" component={SupplierSelectionScreen} />
      <Stack.Screen name="GoodsReceiving" component={GoodsReceivingScreen} />
      <Stack.Screen name="PurchaseInvoice" component={PurchaseInvoiceScreen} />
      <Stack.Screen name="PurchaseHistory" component={PurchaseHistoryScreen} />
      <Stack.Screen name="ProcurementAnalytics" component={ProcurementAnalyticsScreen} />

      {/* Payments & Finance */}
      <Stack.Screen name="PaymentsDashboard" component={PaymentsDashboardScreen} />
      <Stack.Screen name="PaymentTransactions" component={PaymentTransactionsScreen} />
      <Stack.Screen name="PaymentDetails" component={PaymentDetailsScreen} />
      <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
      <Stack.Screen name="CashManagement" component={CashManagementScreen} />
      <Stack.Screen name="BankAccounts" component={BankAccountsScreen} />
      <Stack.Screen name="BankTransactions" component={BankTransactionsScreen} />
      <Stack.Screen name="PaymentReconciliation" component={PaymentReconciliationScreen} />
      <Stack.Screen name="ExpenseDashboard" component={ExpenseDashboardScreen} />
      <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
      <Stack.Screen name="ExpenseDetails" component={ExpenseDetailsScreen} />
      <Stack.Screen name="ExpenseCategories" component={ExpenseCategoriesScreen} />
      <Stack.Screen name="ExpenseHistory" component={ExpenseHistoryScreen} />
      <Stack.Screen name="CashFlowOverview" component={CashFlowOverviewScreen} />
      <Stack.Screen name="FinancialSummary" component={FinancialSummaryScreen} />

      {/* Customers & CRM */}
      <Stack.Screen name="CustomerDirectory" component={CustomerDirectoryScreen} />
      <Stack.Screen name="AddCustomer" component={AddCustomerScreen} />
      <Stack.Screen name="EditCustomer" component={EditCustomerScreen} />
      <Stack.Screen name="CustomerDetails" component={CustomerDetailsScreen} />
      <Stack.Screen name="CustomerPurchaseHistory" component={CustomerPurchaseHistoryScreen} />
      <Stack.Screen name="CustomerLifetimeValue" component={CustomerLifetimeValueScreen} />
      <Stack.Screen name="CustomerActivity" component={CustomerActivityScreen} />
      <Stack.Screen name="CustomerSegments" component={CustomerSegmentsScreen} />
      <Stack.Screen name="CustomerCampaigns" component={CustomerCampaignsScreen} />
      <Stack.Screen name="CustomerFeedback" component={CustomerFeedbackScreen} />

      {/* Suppliers & Vendors */}
      <Stack.Screen name="SupplierDirectory" component={SupplierDirectoryScreen} />
      <Stack.Screen name="AddSupplier" component={AddSupplierScreen} />
      <Stack.Screen name="EditSupplier" component={EditSupplierScreen} />
      <Stack.Screen name="SupplierDetails" component={SupplierDetailsScreen} />
      <Stack.Screen name="SupplierPerformance" component={SupplierPerformanceScreen} />
      <Stack.Screen name="SupplierPurchaseHistory" component={SupplierPurchaseHistoryScreen} />
      <Stack.Screen name="SupplierPaymentHistory" component={SupplierPaymentHistoryScreen} />
      <Stack.Screen name="SupplierSLAMonitoring" component={SupplierSLAMonitoringScreen} />

      {/* AI & ML Intelligence */}
      <Stack.Screen name="AICommandCenter" component={AICommandCenterScreen} />
      <Stack.Screen name="AIAssistantsDirectory" component={AIAssistantsDirectoryScreen} />
      <Stack.Screen name="SalesCopilot" component={SalesCopilotScreen} />
      <Stack.Screen name="ProcurementCopilot" component={ProcurementCopilotScreen} />
      <Stack.Screen name="InventoryCopilot" component={InventoryCopilotScreen} />
      <Stack.Screen name="MarketingCopilot" component={MarketingCopilotScreen} />
      <Stack.Screen name="SupportCopilot" component={SupportCopilotScreen} />
      <Stack.Screen name="FinanceCopilot" component={FinanceCopilotScreen} />
      <Stack.Screen name="AIConversationHistory" component={AIConversationHistoryScreen} />
      <Stack.Screen name="DemandForecasting" component={DemandForecastingScreen} />
      <Stack.Screen name="EOQCalculator" component={EOQCalculatorScreen} />
      <Stack.Screen name="ProductRecommendations" component={ProductRecommendationsScreen} />
      <Stack.Screen name="FrequentlyBoughtTogether" component={FrequentlyBoughtTogetherScreen} />
      <Stack.Screen name="AnomalyDetection" component={AnomalyDetectionScreen} />
      <Stack.Screen name="CashFlowPrediction" component={CashFlowPredictionScreen} />
      <Stack.Screen name="AISegmentation" component={AISegmentationScreen} />
      <Stack.Screen name="CustomerPersonaDetails" component={CustomerPersonaDetailsScreen} />
      <Stack.Screen name="AIRecommendationsApproval" component={AIRecommendationsApprovalScreen} />
      <Stack.Screen name="AIActionHistory" component={AIActionHistoryScreen} />

      {/* Reports & Analytics */}
      <Stack.Screen name="SalesReports" component={SalesReportsScreen} />
      <Stack.Screen name="InventoryReports" component={InventoryReportsScreen} />
      <Stack.Screen name="PurchaseReports" component={PurchaseReportsScreen} />
      <Stack.Screen name="ExpenseReports" component={ExpenseReportsScreen} />
      <Stack.Screen name="ProfitLossReports" component={ProfitLossReportsScreen} />
      <Stack.Screen name="TaxReports" component={TaxReportsScreen} />
      <Stack.Screen name="FinancialAnalytics" component={FinancialAnalyticsScreen} />
      <Stack.Screen name="ExportReports" component={ExportReportsScreen} />

      {/* Team, Settings & Subscription */}
      <Stack.Screen name="TeamMembers" component={TeamMembersScreen} />
      <Stack.Screen name="InviteTeamMember" component={InviteTeamMemberScreen} />
      <Stack.Screen name="MemberDetails" component={MemberDetailsScreen} />
      <Stack.Screen name="RolesPermissions" component={RolesPermissionsScreen} />
      <Stack.Screen name="BusinessSettings" component={BusinessSettingsScreen} />
      <Stack.Screen name="BranchSettings" component={BranchSettingsScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="SecuritySettings" component={SecuritySettingsScreen} />
      <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
      <Stack.Screen name="SubscriptionDetails" component={SubscriptionDetailsScreen} />
      <Stack.Screen name="BillingHistory" component={BillingHistoryScreen} />
      <Stack.Screen name="BillingMethods" component={BillingMethodsScreen} />
    </Stack.Navigator>
  );
};
