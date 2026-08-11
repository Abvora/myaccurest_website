import {
  BadgeIndianRupee, Boxes, Building2, ChartNoAxesCombined, ClipboardCheck,
  Factory, FileText, Fingerprint, HandCoins, Headphones, Landmark, PackageCheck,
  ReceiptIndianRupee, ShieldCheck, ShoppingCart, Store, Truck, UsersRound,
} from "lucide-react";

export const navGroups = {
  solutions: ["Manufacturing", "Trading", "Distribution", "Retail", "Services", "Multi-Company Business"],
  modules: ["Sales & Quotations", "Purchase Orders", "Stock", "GST & Billing", "Accounts & Payments", "HR & Payroll", "Business Reports"],
};

export const platformGroups = {
  Business: ["Customers", "Sales", "Quotations", "Invoices"],
  Operations: ["Products", "Purchase Orders", "Vendors", "Stock"],
  Finance: ["GST & Billing", "Accounting", "Payments", "Receivables"],
  People: ["Employees", "Attendance", "Leave", "Payroll"],
  Analytics: ["Sales reports", "Purchase reports", "Stock reports", "Financial reports"],
};

export const moduleStories = [
  { key: "sales", eyebrow: "Sales", title: "Create quotations and bills without confusion.", text: "Keep customer details, quotations, invoices and payment status together. Your team can quickly see what was sold and what payment is still pending.", points: ["Customer details", "Quotations and invoices", "Payment status"], icon: ShoppingCart },
  { key: "inventory", eyebrow: "Stock", title: "Always know how much stock you have.", text: "See what came in, what was sold, what is left and which products are running low—all from one clear screen.", points: ["Current stock", "Stock movement", "Low-stock alerts"], icon: Boxes },
  { key: "purchase", eyebrow: "Purchase", title: "Keep track of what you buy and from whom.", text: "Store supplier details, create purchase orders and check pending payments without searching through different files.", points: ["Vendor details", "Purchase orders", "Pending payments"], icon: Truck },
  { key: "finance", eyebrow: "GST, billing & accounts", title: "Create bills and understand your money clearly.", text: "Prepare GST bills, record money coming in and going out, and check profit, balance and transaction reports.", points: ["GST invoices", "Payments in and out", "Financial reports"], icon: ReceiptIndianRupee },
  { key: "people", eyebrow: "HR & payroll", title: "Manage employees without paper registers.", text: "Keep employee details, attendance, leave, salary advances and payroll work in the same system.", points: ["Employees", "Attendance and leave", "Payroll"], icon: UsersRound },
];

export const roles = [
  { role: "Owner", area: "Business overview", icon: Building2 },
  { role: "Manager", area: "Operations", icon: ClipboardCheck },
  { role: "Accountant", area: "Finance", icon: Landmark },
  { role: "HR", area: "People", icon: UsersRound },
  { role: "Sales", area: "Customers", icon: HandCoins },
  { role: "Store", area: "Inventory", icon: PackageCheck },
];

export const industries = [
  { name: "Manufacturing", text: "Keep products, materials, stock, purchases, sales and payments in one place.", icon: Factory },
  { name: "Trading", text: "Connect buying, selling, inventory and payments in one operating view.", icon: ChartNoAxesCombined },
  { name: "Distribution", text: "Keep fast-moving products, vendors and customer orders easier to control.", icon: Truck },
  { name: "Retail & wholesale", text: "Bring products, billing, stock and reporting together across daily operations.", icon: Store },
  { name: "Services", text: "Manage customers, billing, teams and financial visibility from a shared platform.", icon: Headphones },
  { name: "Multi-company", text: "Keep each company's information separate and control which modules its users can access.", icon: Building2 },
];

export const securityItems = [
  { title: "Role-based access", icon: Fingerprint },
  { title: "Approval workflows", icon: ClipboardCheck },
  { title: "Multi-company ready", icon: Building2 },
  { title: "Transaction visibility", icon: FileText },
  { title: "Controlled access", icon: ShieldCheck },
  { title: "Company-level settings", icon: PackageCheck },
];

export const faqs = [
  ["What is business management software?", "It keeps sales, purchase, stock, billing, payments, employees and reports together so you do not repeat the same work in different places."],
  ["Which businesses can use Accurest?", "Accurest is positioned for growing manufacturing, trading, distribution, retail, wholesale and service businesses."],
  ["Does it support GST?", "Yes. GST-aware billing and reporting are available and can be configured for a company's operating needs."],
  ["Can multiple companies be managed?", "Yes. Company data can be kept separate, with module access controlled for each company."],
  ["Can roles and permissions be configured?", "Yes. Administrators can control the modules and actions available to different users."],
  ["Does it support inventory and accounting?", "Inventory, stock, payments and key financial reports work as connected parts of the platform."],
  ["Does it support HR and payroll?", "Employee records, attendance, leave and payroll workflows are included in the platform offering."],
  ["Can Accurest be configured for my business?", "Your requirements can be reviewed during the demo so the right modules and setup can be discussed."],
  ["How can we request a demo?", "Use any Book a Demo button and share your business requirements. Our team can then arrange a product walkthrough."],
];

export const iconMap = { BadgeIndianRupee };
