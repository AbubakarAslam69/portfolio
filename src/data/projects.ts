// DRAFT CONTENT: wording marked DRAFT is written from the brief, not from
// details you supplied. Replace it with the real story before launch.

export type Project = {
  id: string;
  code: string; // case file number shown on the card
  title: string;
  summary: string;
  status: "LIVE" | "DELIVERED" | "PROTOTYPE" | "IN PROGRESS" | "PLANNED";
  role: string;
  stack: string[];
  problem: string;
  built: string[];
  /** Optional: who uses the system and what each role can do. */
  roles?: { name: string; can: string }[];
  /** Optional: short list of security measures worth showing a client. */
  security?: string[];
  /** Short bullet panel shown beside the case file, e.g. what a template includes. */
  highlights?: { title: string; items: string[] };
  result: string;
  screenshot?: string; // single image in /public, e.g. "/shots/name.webp"
  /** Several screens: shown as a gallery with thumbnails. Takes priority over `screenshot`. */
  screenshots?: { src: string; alt: string; caption: string }[];
  live?: string;
  github?: string;
  /** "request" = code stays private; shows a "Request source access" button instead of a GitHub link. */
  sourceAccess?: "request";
  /** Optional "Try it" box for projects with a hosted demo. */
  /** Editions of a product. `available: false` renders as not yet available. */
  versions?: { name: string; available: boolean; note: string }[];
  rolesTitle?: string; // heading for the roles panel (default "Who uses it")
  demo?: {
    url: string;
    intro: string;
    logins: { as: string; email: string }[];
    password?: string; // shown with a copy button when set
    passwordNote?: string; // fallback text when no password is shown
    steps: { as?: string; text: string }[];
  };
};

export const projects: Project[] = [
  {
    id: "yugen-ui",
    code: "M-001",
    title: "Yūgen UI Admin Dashboard",
    summary: "A custom-built admin dashboard template with 59 pages: analytics, CRM, eCommerce, applications, forms, tables and sign-in screens.",
    status: "LIVE",
    role: "Front-end developer",
    stack: ["PHP 8", "Bootstrap", "JavaScript", "PWA"],
    // DRAFT: the problem is inferred from the README
    problem:
      "Every admin panel, CRM or shop back office needs the same screens, and designing them from scratch takes weeks before any real work starts.",
    built: [
      "59 pages across four dashboards, eCommerce, chat, calendar, file manager, tables, forms and account screens.",
      "Eight themes, each in light and dark, with a customize panel for accent colour, radius, density, layout and right-to-left.",
      "A command palette, keyboard shortcuts, pinned pages and a widget gallery with saved layouts.",
      "An installable app with an offline page, and a lite mode that switches on automatically for slow computers.",
      "Searchable documentation inside the product.",
    ],
    result: "Live as a front-end demo. It has no database: you connect your own backend for real data and sign-in.",
    screenshots: [
      { src: "/shots/yugen-analytics.webp", alt: "Analytics dashboard with KPI cards and activity charts", caption: "Analytics dashboard: KPI cards, charts and widgets." },
      { src: "/shots/yugen-crm-dark.webp", alt: "CRM dashboard in dark theme with visitor analytics", caption: "CRM dashboard in dark mode." },
      { src: "/shots/yugen-ecommerce.webp", alt: "eCommerce dashboard with revenue breakdown and sales by category", caption: "eCommerce dashboard: revenue and sales by category." },
      { src: "/shots/yugen-calendar.webp", alt: "Calendar in month view with events", caption: "Calendar with month, week and day views." },
      { src: "/shots/yugen-chat-dark-ocean.webp", alt: "Chat application in a dark ocean theme", caption: "Chat screen in the Ocean theme, dark." },
      { src: "/shots/yugen-data-tables.webp", alt: "Data table with search, filter and export buttons", caption: "Data tables with search, filters and export." },
      { src: "/shots/yugen-infographic-violet.webp", alt: "Infographic dashboard in the violet theme", caption: "Infographic dashboard in the Violet theme." },
      { src: "/shots/yugen-command-palette.webp", alt: "Command palette listing theme and layout actions", caption: "Command palette with a live preview pane." },
    ],
    demo: {
      url: "https://yugen-dashboard.42web.io/",
      intro: "Open the live dashboard. No account is needed: it is a front-end demo, and your settings stay in your own browser.",
      logins: [],
      steps: [
        { text: "Click the floating gear button and try a theme, an accent colour or right-to-left." },
        { text: "Press Ctrl/Cmd + K to jump to any page from the command palette." },
        { text: "Open Calendar, add an event and reload: it is still there." },
        { text: "Open Data Tables, search and sort, then export to CSV or Excel." },
      ],
    },
    versions: [
      { name: "Core PHP", available: true, note: "PHP 8, no framework. This is the live demo." },
      { name: "Laravel 13", available: true, note: "Blade port, needs PHP 8.4+. Does not yet include the newest changes such as lite mode and offline icons." },
      { name: ".NET 10", available: true, note: "Port built on SDK 10.0.403 with 0 errors. 57 pages render the same HTML as the PHP version, apart from intended changes." },
    ],
    rolesTitle: "Who it's for",
    roles: [
      { name: "Admin panels", can: "Start with finished screens and connect your own backend." },
      { name: "CRM and client portals", can: "Dashboards, tables, profiles and notifications are already designed." },
      { name: "Shop back offices", can: "Products, categories, orders, customers and invoices." },
    ],
    highlights: {
      title: "Under the hood",
      items: [
        "Core PHP pages with shared header, sidebar and footer includes",
        "CSS, JavaScript, fonts and icons bundled locally, with no build step",
        "Installable app with a service worker and offline page",
        "Cache busting, compression and browser caching for small servers",
        "Heavy libraries load only where they are needed",
      ],
    },
    live: "https://yugen-dashboard.42web.io/",
    sourceAccess: "request",
  },
  {
    id: "hemoglobe",
    code: "M-002",
    title: "HemoGlobe",
    summary:
      "Emergency blood logistics: hospitals request blood, blood banks with stock accept, a courier delivers it, and everyone follows the delivery on a live map.",
    status: "LIVE",
    role: "Full-stack developer",
    stack: ["PHP 8", "MySQL / MariaDB", "Bootstrap 5", "Leaflet + OpenStreetMap", "Chart.js", "DataTables", "PHPMailer"],
    problem:
      "Getting blood to a hospital in an emergency means coordinating three parties: the hospital that needs it, a blood bank with the right stock, and a courier. Requests are slow to place, nobody can see what's available, and once the blood is on the road nobody can see where it is.",
    built: [
      "A request flow end to end: the hospital asks for a blood type, units and urgency; blood banks that can supply it see the request (urgent and nearest first) and accept it.",
      "Live delivery tracking on a map for everyone involved. Couriers need no account: they open a private, signed link and share their location.",
      "Hospital and blood bank search from OpenStreetMap at registration, so facilities are found, not typed in.",
      "An admin console to approve registrations, manage facilities and couriers, assign deliveries, see all stock, and sign in as a facility for support.",
      "Searchable, exportable tables, stock charts, password reset by email, and light and dark themes.",
      "Written in plain PHP 8 with no framework, on MySQL through PDO, so it runs on ordinary shared hosting.",
    ],
    roles: [
      { name: "Hospital", can: "Request blood (type, units, urgency), track the courier, confirm receipt." },
      { name: "Blood bank", can: "Keep stock up to date, see the requests it can supply, accept them." },
      { name: "Admin", can: "Approve registrations, manage facilities and couriers, assign deliveries, see all stock." },
      { name: "Courier", can: "Opens a private link and shares their location. No account needed." },
    ],
    security: [
      "Prepared statements and bcrypt-hashed passwords",
      "CSRF tokens on every form",
      "Role checks on every endpoint",
      "Login rate limiting",
      "Signed courier links",
      "Only hashes of remember and reset tokens are stored",
    ],
    result:
      "A complete working platform, deployed live on free hosting. You can sign in as a hospital or a blood bank and watch a delivery play out on the map.",
    screenshots: [
      {
        src: "/shots/hemoglobe-hospital.webp",
        alt: "HemoGlobe hospital portal showing blood requests with urgency and status",
        caption: "Hospital portal: request blood and follow every request from raised to delivered.",
      },
      {
        src: "/shots/hemoglobe-admin-overview.webp",
        alt: "HemoGlobe admin overview with dispatch volume chart, pending approvals and network blood stock",
        caption: "Admin overview: dispatch volume, pending approvals and network-wide stock.",
      },
      {
        src: "/shots/hemoglobe-dispatches.webp",
        alt: "HemoGlobe active dispatches table with assign courier, track and mark delivered actions",
        caption: "Dispatch board: assign a courier, track the delivery, mark it delivered.",
      },
      {
        src: "/shots/hemoglobe-login.webp",
        alt: "HemoGlobe sign-in page",
        caption: "Sign-in, with password reset and organisation registration.",
      },
    ],
    live: "https://hemoglobe.42web.io/login",
    github: undefined,
    sourceAccess: "request",
    demo: {
      url: "https://hemoglobe.42web.io/login",
      intro:
        "Try the live app with a demo account. Hospitals request blood, blood banks accept, and couriers deliver with live tracking.",
      logins: [
        { as: "Hospital", email: "hospital@demo.test" },
        { as: "Blood bank", email: "bank@demo.test" },
      ],
      password: "demodata@453", // same for both demo accounts
      steps: [
        {
          as: "Hospital",
          text: "Request blood, open Track on the delivery that's on the way, and click Play demo ride.",
        },
        { as: "Blood bank", text: "See the stock and accept the incoming request." },
      ],
    },
  },
  {
    id: "clinic-billing",
    code: "M-003",
    title: "Clinic Appointment and Billing System",
    summary: "A clinic management app that covers the path from booking a patient to printing their invoice, in plain PHP with no framework.",
    status: "LIVE",
    role: "Full-stack developer",
    stack: ["PHP 8", "MySQL / MariaDB", "PDO", "Sessions", "JavaScript"],
    // DRAFT: the problem is inferred from the brief
    problem:
      "Small clinics often juggle a paper appointment book, loose patient notes and separate billing. Double-bookings happen, and unpaid balances are easy to lose track of.",
    built: [
      "Patient registration, search as you type, full history, and archive and restore.",
      "Weekly working hours and slot length for each doctor.",
      "Booking, cancelling and no-shows, with double booking prevented for both doctors and patients.",
      "Visit notes with symptoms, diagnosis, prescription and private notes.",
      "Itemised invoices with discounts, part payments, voiding and a printable version.",
      "A dashboard with today's appointments, revenue this month and total owed.",
      "Pages that change without reloading, light and dark mode, phone layouts and Ctrl+K page jumping.",
    ],
    roles: [
      { name: "Admin", can: "Manages staff and schedules, archives patients and voids invoices." },
      { name: "Doctor", can: "Sees patients and writes visit notes for their own appointments." },
      { name: "Receptionist", can: "Registers patients, books appointments, takes payments." },
    ],
    security: [
      "Hashed passwords and prepared statements",
      "CSRF tokens on every form",
      "Escaped output and a content security policy that blocks inline scripts",
      "Role checks on the server for every route",
      "Session timeouts and login throttling",
    ],
    result: "Live, with a public receptionist account to try it.",
    screenshots: [
      { src: "/shots/clinic-dashboard.webp", alt: "Dashboard with appointments today, revenue and outstanding balance", caption: "Dashboard: today's appointments, revenue this month and total owed." },
      { src: "/shots/clinic-patients.webp", alt: "Patient list with search", caption: "Patients, searchable as you type." },
      { src: "/shots/clinic-patient-history.webp", alt: "Patient record with allergies and visit history", caption: "Patient history: allergies, visits, notes and billing in one place." },
      { src: "/shots/clinic-schedule.webp", alt: "Doctor weekly schedule", caption: "Weekly working hours and slot length for each doctor." },
      { src: "/shots/clinic-booking.webp", alt: "Appointment booking screen", caption: "Booking only offers free slots." },
      { src: "/shots/clinic-visit-notes.webp", alt: "Visit notes form", caption: "Visit notes: symptoms, diagnosis and prescription." },
      { src: "/shots/clinic-invoice.webp", alt: "Invoice with items and payments", caption: "Itemised invoice with discounts and part payments." },
      { src: "/shots/clinic-invoice-print.webp", alt: "Printable invoice", caption: "Printable invoice, which can also be saved as PDF." },
      { src: "/shots/clinic-login.webp", alt: "Sign-in page", caption: "Staff sign-in." },
    ],
    demo: {
      url: "https://clinic-manager.ct.ws/",
      intro: "Try the live app as the receptionist. Please use made-up patient details only.",
      logins: [{ as: "Receptionist", email: "reception@clinic.test" }],
      password: "Reception@12345", // public demo account
      steps: [
        { text: "Register a patient, then search for them as you type." },
        { text: "Book an appointment: only free slots are offered." },
        { text: "Open an invoice under Billing and view its printable version." },
      ],
    },
    live: "https://clinic-manager.ct.ws/",
    sourceAccess: "request",
  },
  {
    id: "tallyfern",
    code: "M-004",
    title: "Tallyfern",
    summary: "A small bookkeeping app for freelancers: what you earned, what you spent and who still owes you. A Laravel 13 REST API with a web dashboard on top.",
    status: "LIVE",
    role: "Full-stack developer",
    stack: ["Laravel 13", "PHP 8.4", "MySQL", "Sanctum", "Bootstrap", "DataTables"],
    // DRAFT: the problem is inferred from the brief
    problem:
      "Freelancers track clients, invoices and expenses across spreadsheets and chat threads, which makes it hard to see who still owes what or how the month went.",
    built: [
      "Clients, invoices, payments and expenses, with each user seeing only their own data.",
      "Invoices with line items, discount and tax, totals and numbers filled in, PDF download and email to the client.",
      "Full or partial payments: an invoice turns paid at zero balance and overdue after its due date.",
      "A dashboard with income against expenses by month, spending by category, top clients and outstanding amounts.",
      "Tables with per-column search, sorting, hidden columns and CSV or Excel export, stacking into cards on phones.",
      "An admin area to manage accounts and step into any of them to help.",
      "An OpenAPI file describing every endpoint, and feature tests.",
    ],
    rolesTitle: "Who uses it",
    roles: [
      { name: "User", can: "Manages their own clients, invoices, payments and expenses." },
      { name: "Demo", can: "The same on sample data, but cannot send email or sign out other visitors." },
      { name: "Admin", can: "Everything above, plus create, edit, disable and delete accounts." },
    ],
    security: [
      "Hashed API tokens that expire after 30 days",
      "A strict content security policy that blocks scripts not served by the app",
      "Policies block access to other people's records",
      "Rate limits on login, registration and invoice email",
      "Strict security headers and an allow-list of browser origins",
      "PDF generation with PHP, JavaScript and remote loading switched off",
    ],
    result: "Live, with a public demo account to try it.",
    screenshots: [
      { src: "/shots/tallyfern-dashboard.webp", alt: "Dashboard with income, expenses and outstanding totals and charts", caption: "Dashboard: income against expenses, spending by category and who owes you." },
      { src: "/shots/tallyfern-invoices.webp", alt: "Invoice list with statuses and balances", caption: "Invoices with status, total and balance, searchable and exportable." },
      { src: "/shots/tallyfern-invoice.webp", alt: "A single invoice with line items, totals and payments", caption: "One invoice: line items, totals, payments and PDF download." },
      { src: "/shots/tallyfern-clients.webp", alt: "Client list", caption: "Clients, with column search and CSV or Excel export." },
      { src: "/shots/tallyfern-expenses.webp", alt: "Expense list with categories and vendors", caption: "Expenses by category and vendor." },
      { src: "/shots/tallyfern-phone.webp", alt: "Dashboard on a phone", caption: "The dashboard on a phone." },
    ],
    demo: {
      url: "https://tallyfern.fwh.is/",
      intro: "Try the live app with the demo account. It holds sample data and cannot send email.",
      logins: [{ as: "Demo user", email: "demo@example.com" }],
      password: "password",
      steps: [
        { text: "Add a client, then create an invoice with a few line items, a discount and tax." },
        { text: "Mark the invoice as sent and record a partial payment." },
        { text: "Download the invoice as a PDF." },
        { text: "Open the dashboard and compare income with expenses." },
      ],
    },
    live: "https://tallyfern.fwh.is/",
    sourceAccess: "request",
  },
  {
    id: "tablecall",
    code: "M-005",
    title: "TableCall",
    summary: "Scan. Order. Ding! Guests order from their table by QR code, and the order appears on the kitchen's live board.",
    status: "LIVE",
    role: "Full-stack developer",
    stack: ["Laravel 13", "PHP 8.4", "MySQL", "Sanctum", "React", "TypeScript", "Tailwind CSS", "TanStack Query"],
    problem:
      "Small restaurants and cafés lose time and accuracy when orders travel on paper.",
    built: [
      "Guest ordering from a table's QR code on their own phone, with no app or account, and live order status.",
      "A kitchen board that moves orders from new to preparing, ready and served, with waiting times and a new-order chime.",
      "Menu management with categories, photos, options and a sold-out switch.",
      "Bills per table visit, marked paid by staff: there are no online payments.",
      "Sales reports by day, best sellers and busiest hours.",
      "Printable table QR codes, staff accounts with roles, and a resettable demo with sample data.",
    ],
    rolesTitle: "Who uses it",
    roles: [
      { name: "Guest", can: "Scans the table's code, orders and follows the order. No account needed." },
      { name: "Kitchen", can: "Works the live board, and sees and settles bills." },
      { name: "Admin", can: "Everything the kitchen does, plus menu, tables, staff and sales reports." },
    ],
    security: [
      "Prices and totals are worked out on the server, never sent by the browser",
      "Expiring sign-in tokens",
      "Rate limits on sign-in, guest ordering and demo reset",
      "A content security policy that only runs the site's own scripts",
      "Uploaded photos are redrawn before saving",
    ],
    result: "Live, with demo accounts to try it.",
    screenshots: [
      { src: "/shots/tablecall-kitchen-board.webp", alt: "Kitchen board with orders in New, Preparing, Ready and Served columns", caption: "Kitchen board: orders move from new to served, with waiting times." },
      { src: "/shots/tablecall-guest-menu.webp", alt: "Guest menu on a phone, showing Table 6 with dishes and prices", caption: "What a guest sees on their phone after scanning the table's code." },
      { src: "/shots/tablecall-menu.webp", alt: "Menu management screen", caption: "Menu management: categories, dishes and sold-out switches." },
      { src: "/shots/tablecall-bills.webp", alt: "Bills screen", caption: "Bills: one per table visit." },
      { src: "/shots/tablecall-reports.webp", alt: "Sales reports screen", caption: "Sales reports from paid bills." },
      { src: "/shots/tablecall-login.webp", alt: "Staff sign-in page with demo account buttons", caption: "Staff sign-in with one-click demo accounts." },
    ],
    demo: {
      url: "https://tablecall.ct.ws/",
      intro: "Try the live app with a demo account. The sign-in page has one-click buttons for both.",
      logins: [
        { as: "Admin", email: "admin@demo.test" },
        { as: "Kitchen", email: "kitchen@demo.test" },
      ],
      password: "demo1234", // public demo accounts, locked against editing
      steps: [
        { as: "Kitchen", text: "Move an order along the board, from new to served." },
        { as: "Admin", text: "Open Tables, then use a table's link on your phone to order as a guest." },
        { as: "Admin", text: "Settle a bill and check the sales reports." },
      ],
    },
    live: "https://tablecall.ct.ws/",
    sourceAccess: "request",
  },
];
