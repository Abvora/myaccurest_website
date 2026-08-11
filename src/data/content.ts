import {
  BadgeIndianRupee, Boxes, Building2, ChartNoAxesCombined, ClipboardCheck,
  Factory, FileText, Fingerprint, HandCoins, Headphones, Landmark, PackageCheck,
  ReceiptIndianRupee, ShieldCheck, ShoppingCart, Store, Truck, UsersRound,
} from "lucide-react";

export const navGroups = {
  solutions: ["Small & Medium Business", "Manufacturing", "Distribution", "Retail", "Services", "Multi-Branch Business"],
  modules: ["Sales", "Purchase", "Inventory", "GST & Billing", "Accounting", "HR & Payroll", "CRM", "Production", "Reports"],
};

export const platformGroups = {
  Business: ["CRM", "Sales", "Quotations", "Customers"],
  Operations: ["Inventory", "Purchase", "Production", "Stock"],
  Finance: ["GST & Billing", "Accounting", "Payments", "Receivables"],
  People: ["Employees", "Attendance", "Leave", "Payroll"],
  Analytics: ["Reports", "Dashboards", "Cash flow", "Business analytics"],
};

export const moduleStories = [
  { key: "sales", eyebrow: "Sales", title: "Move from enquiry to payment without losing context.", text: "Create quotations and invoices, follow customer activity, and keep payment status visible to the right people.", points: ["Quotations and invoices", "Customer history", "Payment visibility"], icon: ShoppingCart },
  { key: "inventory", eyebrow: "Inventory", title: "Know what is available, moving and running low.", text: "Give teams a shared view of products and stock movement so everyday decisions begin with dependable information.", points: ["Stock levels", "Low-stock signals", "Product movement"], icon: Boxes },
  { key: "purchase", eyebrow: "Purchase", title: "Bring vendors, orders and payables into one process.", text: "Standardize purchasing from supplier selection through purchase orders and payment tracking.", points: ["Vendor management", "Purchase orders", "Payable status"], icon: Truck },
  { key: "finance", eyebrow: "GST & finance", title: "Keep billing and business reporting connected.", text: "Prepare GST-aware documents, manage incoming and outgoing payments, and understand the numbers behind daily operations.", points: ["GST-ready billing", "Receivables and payables", "Financial reports"], icon: ReceiptIndianRupee },
  { key: "people", eyebrow: "HR & payroll", title: "Run people operations with clarity.", text: "Organize employee records, attendance, leave and payroll workflows in the same business system.", points: ["Employee records", "Attendance and leave", "Payroll workflows"], icon: UsersRound },
  { key: "production", eyebrow: "Production", title: "Connect materials and work to the wider business.", text: "Plan production activity with visibility into material requirements, progress and the operational picture around it.", points: ["Production planning", "Material visibility", "Work progress"], icon: Factory },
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
  { name: "Manufacturing", text: "Coordinate materials, stock, purchasing, sales and production visibility.", icon: Factory },
  { name: "Trading", text: "Connect buying, selling, inventory and payments in one operating view.", icon: ChartNoAxesCombined },
  { name: "Distribution", text: "Keep fast-moving products, vendors and customer orders easier to control.", icon: Truck },
  { name: "Retail & wholesale", text: "Bring products, billing, stock and reporting together across daily operations.", icon: Store },
  { name: "Services", text: "Manage customers, billing, teams and financial visibility from a shared platform.", icon: Headphones },
  { name: "Multi-branch", text: "Give each team appropriate access while management retains a connected view.", icon: Building2 },
];

export const securityItems = [
  { title: "Role-based access", icon: Fingerprint },
  { title: "Approval workflows", icon: ClipboardCheck },
  { title: "Multi-company ready", icon: Building2 },
  { title: "Activity visibility", icon: FileText },
  { title: "Controlled access", icon: ShieldCheck },
  { title: "Business continuity", icon: PackageCheck },
];

export const faqs = [
  ["What is ERP?", "ERP connects core business processes and information in one system, reducing duplicate work and disconnected records."],
  ["Which businesses can use Accurest?", "Accurest is positioned for growing manufacturing, trading, distribution, retail, wholesale and service businesses."],
  ["Does it support GST?", "Yes. GST-aware billing and reporting are available and can be configured for a company's operating needs."],
  ["Can multiple branches be managed?", "The platform is designed for multi-company and multi-branch operations with controlled access."],
  ["Can roles and permissions be configured?", "Yes. Administrators can control the modules and actions available to different users."],
  ["Does it support inventory and accounting?", "Inventory, stock, payments and key financial reports work as connected parts of the platform."],
  ["Does it support HR and payroll?", "Employee records, attendance, leave and payroll workflows are included in the platform offering."],
  ["Can the ERP be customized?", "Requirements can be reviewed during discovery so the right configuration and implementation scope can be proposed."],
  ["How can we request a demo?", "Use any Book a Demo button and share your business requirements. Our team can then arrange a product walkthrough."],
];

export const footerLinks = {
  Product: ["Features", "Modules", "Pricing"],
  Solutions: ["Manufacturing", "Retail", "Distribution", "Services"],
  Company: ["About", "Contact", "Careers"],
  Resources: ["Guides", "Documentation", "FAQs"],
  Legal: ["Privacy", "Terms"],
};

export const iconMap = { BadgeIndianRupee };
