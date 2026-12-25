/**
 * Session 06 Practical Assignment Data — Ledger Creation in Tally Prime
 *
 * Uses the exact same 3 companies and all 55 Accounting Sub-Groups already created
 * in Session 05 (23 for JMD Textiles, 16 for Sahyadri Electronics, 16 for Shree Ganesh Agro).
 * Each Accounting Sub-Group contains exactly 3 unique, industry-authentic ledgers (165 total).
 */

export interface SubGroupLedgerTask {
  subGroup: string;
  primaryGroup: string;
  ledgers: [string, string, string];
}

export interface CompanyLedgerAssignment {
  id: string;
  sessionFiveAssignmentId: string;
  number: number;
  shortTitle: string;
  companyName: string;
  businessType: string;
  financialYear: string;
  subGroupTasks: SubGroupLedgerTask[];
}

export const SESSION_06_LEDGER_ASSIGNMENTS: CompanyLedgerAssignment[] = [
  {
    id: 'ledger-assign-01-jmd-textiles',
    sessionFiveAssignmentId: 'assign-01-jmd-textiles',
    number: 1,
    shortTitle: 'Assignment 1: JMD Textiles',
    companyName: 'JMD Textiles India Pvt Ltd',
    businessType: 'Textiles & Apparel Company',
    financialYear: '2023-24',
    subGroupTasks: [
      {
        subGroup: 'Labour Cost Expenses',
        primaryGroup: 'Direct Expenses',
        ledgers: [
          'Weaving Floor Wages A/c',
          'Stitching & Tailoring Labour A/c',
          'Factory Loading & Unloading Wages A/c',
        ],
      },
      {
        subGroup: 'Royalty & Other Charges',
        primaryGroup: 'Direct Expenses',
        ledgers: [
          'Fabric Design Royalty A/c',
          'Brand Licensing Royalty A/c',
          'Dyeing & Processing Job Charges A/c',
        ],
      },
      {
        subGroup: 'Travelling & Conveyance',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Local Conveyance Expenses A/c',
          'Domestic Business Travel A/c',
          'Staff Hotel & Lodging Expenses A/c',
        ],
      },
      {
        subGroup: 'Employee Cost Expenses',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Office Staff Salary A/c',
          'Sales Executive Commission A/c',
          'Overtime & Shift Allowance A/c',
        ],
      },
      {
        subGroup: 'Employee Benefit Expenses',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Employer PF Contribution A/c',
          'Staff Medical Insurance A/c',
          'Employee Canteen & Welfare A/c',
        ],
      },
      {
        subGroup: 'Communication Expenses',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Office Telephone & Landline A/c',
          'Broadband & Internet Charges A/c',
          'Courier & Postage Expenses A/c',
        ],
      },
      {
        subGroup: 'IT Expenses',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Tally & ERP Software Renewal A/c',
          'Server & Cloud Hosting Charges A/c',
          'Computer AMC & Repairs A/c',
        ],
      },
      {
        subGroup: 'Legal and Professional Expense',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Statutory Audit Fees A/c',
          'GST & Tax Consultancy Fees A/c',
          'Legal Advisory Retainer A/c',
        ],
      },
      {
        subGroup: 'Office Expenses',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Printing & Stationery A/c',
          'Office Housekeeping & Cleaning A/c',
          'Tea, Coffee & Refreshments A/c',
        ],
      },
      {
        subGroup: 'Rates & Taxes',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Municipal Property Tax A/c',
          'Shop Act Licence Renewal Fees A/c',
          'Professional Tax Employer Expense A/c',
        ],
      },
      {
        subGroup: 'Recruitment & Training Expenses',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Job Portal Subscription Charges A/c',
          'HR Placement Agency Fees A/c',
          'Staff Technical Training Workshop A/c',
        ],
      },
      {
        subGroup: 'Rent Expenses',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Head Office Rent A/c',
          'Textile Godown Rent A/c',
          'Showroom Lease Rent A/c',
        ],
      },
      {
        subGroup: 'Sales & Marketing',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Digital Ads & Social Media A/c',
          'Textile Exhibition & Stall Fees A/c',
          'Brochure & Sample Catalogue Printing A/c',
        ],
      },
      {
        subGroup: 'Utility Expenses',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Office Electricity Charges A/c',
          'Water Supply & Tanker Charges A/c',
          'DG Set Diesel & Power Backup A/c',
        ],
      },
      {
        subGroup: 'Other Income',
        primaryGroup: 'Indirect Incomes',
        ledgers: [
          'Bank Fixed Deposit Interest A/c',
          'Discount Received from Suppliers A/c',
          'Textile Fabric Scrap Sale A/c',
        ],
      },
      {
        subGroup: 'Employee Payable',
        primaryGroup: 'Current Liabilities',
        ledgers: [
          'Salary Payable A/c',
          'Staff Bonus Payable A/c',
          'Employee Reimbursement Payable A/c',
        ],
      },
      {
        subGroup: 'Employee Statutory Payments',
        primaryGroup: 'Current Liabilities',
        ledgers: [
          'PF Payable A/c',
          'ESIC Payable A/c',
          'Professional Tax Payable A/c',
        ],
      },
      {
        subGroup: 'Provision for Tax',
        primaryGroup: 'Current Liabilities',
        ledgers: [
          'Income Tax Provision FY 23-24 A/c',
          'Deferred Tax Liability Provision A/c',
          'Advance Tax Adjustment Provision A/c',
        ],
      },
      {
        subGroup: 'Tangible Fixed Assets',
        primaryGroup: 'Fixed Assets',
        ledgers: [
          'Office Furniture & Fixtures A/c',
          'Industrial Sewing Machines A/c',
          'Office Computers & Printers A/c',
        ],
      },
      {
        subGroup: 'In-Tangible Fixed Assets',
        primaryGroup: 'Fixed Assets',
        ledgers: [
          'JMD Brand Trademark A/c',
          'Enterprise Accounting Software Licence A/c',
          'Company E-Commerce Portal Rights A/c',
        ],
      },
      {
        subGroup: 'FD with Banks',
        primaryGroup: 'Investments',
        ledgers: [
          'SBI 3-Year Fixed Deposit A/c',
          'HDFC Corporate Term Deposit A/c',
          'ICICI Tax-Saver FD A/c',
        ],
      },
      {
        subGroup: 'TDS Receivable',
        primaryGroup: 'Current Assets',
        ledgers: [
          'TDS Receivable u/s 194C A/c',
          'TDS Receivable u/s 194J A/c',
          'TDS Receivable on Bank Interest A/c',
        ],
      },
      {
        subGroup: 'With Holding Tax',
        primaryGroup: 'Current Assets',
        ledgers: [
          'TCS Receivable on Fabric Purchase A/c',
          'Export Withholding Tax Credit A/c',
          'Foreign Remittance Tax Credit A/c',
        ],
      },
    ],
  },
  {
    id: 'ledger-assign-02-sahyadri-electronics',
    sessionFiveAssignmentId: 'assign-02-sahyadri-electronics',
    number: 2,
    shortTitle: 'Assignment 2: Sahyadri Electronics',
    companyName: 'Sahyadri Electronics & Appliances Pvt Ltd',
    businessType: 'Electronics Trading & Retail',
    financialYear: '2024-25',
    subGroupTasks: [
      {
        subGroup: 'Pune & Mumbai Retail Showrooms',
        primaryGroup: 'Branch / Divisions',
        ledgers: [
          'Shivaji Nagar Flagship Branch A/c',
          'Kothrud Retail Outlet Branch A/c',
          'Andheri Mumbai Showroom Branch A/c',
        ],
      },
      {
        subGroup: 'Directors Capital Contribution',
        primaryGroup: 'Capital Account',
        ledgers: [
          'Rajesh Kulkarni Equity Capital A/c',
          'Snehal Deshmukh Equity Capital A/c',
          'Director Share Application Capital A/c',
        ],
      },
      {
        subGroup: 'Domestic Appliance Purchases',
        primaryGroup: 'Purchase Accounts',
        ledgers: [
          'Local GST Appliances Purchase @ 18% A/c',
          'Interstate IGST Appliances Purchase @ 28% A/c',
          'Home Kitchen Appliances Purchase A/c',
        ],
      },
      {
        subGroup: 'Imported Electronics Purchases',
        primaryGroup: 'Purchase Accounts',
        ledgers: [
          'Imported Smart TVs Purchase A/c',
          'Imported Audio Systems Purchase A/c',
          'Custom Duty & Clearing Purchase A/c',
        ],
      },
      {
        subGroup: 'Retail Counter Sales',
        primaryGroup: 'Sales Accounts',
        ledgers: [
          'Counter GST Sales @ 18% A/c',
          'Counter GST Sales @ 28% A/c',
          'EMI & Finance Counter Sales A/c',
        ],
      },
      {
        subGroup: 'Corporate & B2B Bulk Sales',
        primaryGroup: 'Sales Accounts',
        ledgers: [
          'Corporate Office Bulk Sales A/c',
          'Interstate B2B IGST Sales A/c',
          'Hospitality & Hotel Bulk Sales A/c',
        ],
      },
      {
        subGroup: 'Extended Warranty Service Income',
        primaryGroup: 'Direct Incomes',
        ledgers: [
          '2-Year Extended Warranty Plan Income A/c',
          'AC Annual Maintenance Contract Income A/c',
          'Paid Installation Service Charges A/c',
        ],
      },
      {
        subGroup: 'Dealer Target Rebate Income',
        primaryGroup: 'Indirect Incomes',
        ledgers: [
          'Quarterly Brand Volume Rebate A/c',
          'Festive Display Scheme Incentive A/c',
          'Cash Payment Prompt Rebate A/c',
        ],
      },
      {
        subGroup: 'Inward Freight & Octroi Charges',
        primaryGroup: 'Direct Expenses',
        ledgers: [
          'Warehouse Inward Transport Freight A/c',
          'Port to Showroom Container Cartage A/c',
          'Transit Goods Insurance Premium A/c',
        ],
      },
      {
        subGroup: 'Home Delivery & Installation Charges',
        primaryGroup: 'Direct Expenses',
        ledgers: [
          'Customer Home Delivery Van Charges A/c',
          'Split AC Wall-Mount Installation Cost A/c',
          'LED TV Technician Fitting Charges A/c',
        ],
      },
      {
        subGroup: 'After-Sales Repair & Servicing',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Spare Parts Replacement Expense A/c',
          'Service Centre Technician Charges A/c',
          'Warranty Claim Handling Expense A/c',
        ],
      },
      {
        subGroup: 'Payment Gateway & POS Charges',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Credit Card POS MDR Charges A/c',
          'UPI & Razorpay Gateway Fees A/c',
          'Bajaj Finserv Subvention Charges A/c',
        ],
      },
      {
        subGroup: 'Maharashtra Credit Customers',
        primaryGroup: 'Sundry Debtors',
        ledgers: [
          'Deccan Grand Hotel Pune A/c',
          'Symbiosis Campus Facilities A/c',
          'Chinchwad Tech Park Infra Pvt Ltd A/c',
        ],
      },
      {
        subGroup: 'National Brand Distributors',
        primaryGroup: 'Sundry Creditors',
        ledgers: [
          'LG Electronics India Distributors A/c',
          'Samsung West India Supply Hub A/c',
          'Voltas Cooling Solutions Distributors A/c',
        ],
      },
      {
        subGroup: 'Working Capital Cash Credit',
        primaryGroup: 'Bank OD A/c',
        ledgers: [
          'Bank of Maharashtra CC Limit A/c',
          'Axis Bank Working Capital OD A/c',
          'Kotak Inventory Funding OD A/c',
        ],
      },
      {
        subGroup: 'Finished Electronics Inventory',
        primaryGroup: 'Stock-in-Hand',
        ledgers: [
          'Air Conditioners Opening Stock A/c',
          'Smart LED Televisions Stock A/c',
          'Refrigerators & Washers Stock A/c',
        ],
      },
    ],
  },
  {
    id: 'ledger-assign-03-ganesh-agro',
    sessionFiveAssignmentId: 'assign-03-ganesh-agro',
    number: 3,
    shortTitle: 'Assignment 3: Shree Ganesh Agro',
    companyName: 'Shree Ganesh Agro Foods LLP',
    businessType: 'Food Processing & Manufacturing',
    financialYear: '2024-25',
    subGroupTasks: [
      {
        subGroup: 'General & Capital Reserves',
        primaryGroup: 'Reserves & Surplus',
        ledgers: [
          'LLP General Reserve Fund A/c',
          'Plant Modernisation Reserve A/c',
          'Retained Earnings Surplus A/c',
        ],
      },
      {
        subGroup: 'Term Loan for Plant Expansion',
        primaryGroup: 'Secured Loans',
        ledgers: [
          'SIDBI Cold Storage Term Loan A/c',
          'SBI Food Processing Machinery Loan A/c',
          'HDFC Commercial Vehicle Hypothecation Loan A/c',
        ],
      },
      {
        subGroup: 'Partners Unsecured Borrowings',
        primaryGroup: 'Unsecured Loans',
        ledgers: [
          'Unsecured Loan from Partner Prakash Patil A/c',
          'Unsecured Loan from Partner Meera Joshi A/c',
          'Inter-Corporate Short-Term Borrowing A/c',
        ],
      },
      {
        subGroup: 'Scheduled Commercial Banks',
        primaryGroup: 'Bank Accounts',
        ledgers: [
          'State Bank of India Current A/c',
          'HDFC Bank Nashik MIDC Current A/c',
          'ICICI Bank Export Collection A/c',
        ],
      },
      {
        subGroup: 'Plant & Branch Petty Cash',
        primaryGroup: 'Cash-in-Hand',
        ledgers: [
          'Satpur Factory Imprest Petty Cash A/c',
          'Mandi Procurement Cash Counter A/c',
          'Nashik Dispatch Office Cash A/c',
        ],
      },
      {
        subGroup: 'MIDC Land & Lease Deposits',
        primaryGroup: 'Deposits (Asset)',
        ledgers: [
          'MIDC Satpur Plot Lease Deposit A/c',
          'MSEDCL High-Tension Electricity Deposit A/c',
          'Cold Storage Ammonia Tank Security Deposit A/c',
        ],
      },
      {
        subGroup: 'Farmer Crop & Mandi Advances',
        primaryGroup: 'Loans & Advances (Asset)',
        ledgers: [
          'Lasalgaon Onion Farmers Advance A/c',
          'Pimpalgaon Grape Growers Advance A/c',
          'APMC Mandi Commission Agent Advance A/c',
        ],
      },
      {
        subGroup: 'GST Output & Input Ledgers',
        primaryGroup: 'Duties & Taxes',
        ledgers: [
          'CGST Ledger A/c',
          'SGST Ledger A/c',
          'IGST Ledger A/c',
        ],
      },
      {
        subGroup: 'Gratuity & Bonus Provisions',
        primaryGroup: 'Provisions',
        ledgers: [
          'Factory Staff Gratuity Provision A/c',
          'Diwali Statutory Bonus Provision A/c',
          'Leave Encashment Provision A/c',
        ],
      },
      {
        subGroup: 'Pre-Operative Incorporation Costs',
        primaryGroup: 'Misc. Expenses (ASSET)',
        ledgers: [
          'LLP Registration & Stamp Duty Expense A/c',
          'Factory Project Feasibility Report Cost A/c',
          'Initial FSSAI Plant Setup Expense A/c',
        ],
      },
      {
        subGroup: 'Unreconciled Bank Clearing',
        primaryGroup: 'Suspense A/c',
        ledgers: [
          'NEFT Unidentified Receipt Suspense A/c',
          'Mandi Settlement Difference Suspense A/c',
          'Cheque Clearing Pending Suspense A/c',
        ],
      },
      {
        subGroup: 'Factory Power & Boiler Fuel',
        primaryGroup: 'Direct Expenses',
        ledgers: [
          'MSEDCL Factory Industrial Power Bill A/c',
          'Steam Boiler Briquette & Biomass Fuel A/c',
          'Cold Room Chiller Electricity A/c',
        ],
      },
      {
        subGroup: 'Food-Grade Packaging & Labelling',
        primaryGroup: 'Direct Expenses',
        ledgers: [
          'Vacuum Food-Grade Pouches Purchase A/c',
          'Corrugated Export Master Cartons A/c',
          'Barcode & FSSAI Printed Labels A/c',
        ],
      },
      {
        subGroup: 'FSSAI Quality Lab & Testing',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Pesticide Residue Lab Testing Fees A/c',
          'Microbiological Food Safety Audit A/c',
          'ISO 22000 Certification Renewal A/c',
        ],
      },
      {
        subGroup: 'Cold Chain Fleet Insurance',
        primaryGroup: 'Indirect Expenses',
        ledgers: [
          'Reefer Van Comprehensive Insurance A/c',
          'Cold Storage Stock Fire Insurance A/c',
          'Marine Cargo Export Transit Insurance A/c',
        ],
      },
      {
        subGroup: 'By-Product & Agro Scrap Realisation',
        primaryGroup: 'Indirect Incomes',
        ledgers: [
          'De-Oiled Agro Husk Sale Income A/c',
          'Rejected Packaging Cardboard Scrap A/c',
          'Empty Food-Grade Drums Sale Income A/c',
        ],
      },
    ],
  },
];
