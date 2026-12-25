export interface CompanyInfoRow {
  particulars: string;
  information: string;
}

export interface GroupMasterRow {
  subGroup: string;
  primaryGroup: string;
}

export interface TallyGroupAssignment {
  id: string;
  number: number;
  shortTitle: string;
  companyName: string;
  businessType: string;
  companyInfo: CompanyInfoRow[];
  groupMasters: GroupMasterRow[];
}

export const SESSION_05_ASSIGNMENTS: TallyGroupAssignment[] = [
  {
    id: 'assign-01-jmd-textiles',
    number: 1,
    shortTitle: 'Assignment 1: JMD Textiles',
    companyName: 'JMD Textiles India Pvt Ltd',
    businessType: 'Textiles & Apparel Company',
    companyInfo: [
      { particulars: 'Name', information: 'JMD Textiles India Pvt Ltd' },
      {
        particulars: 'Address',
        information: 'A202, Kamal Business Park, Malviya Road, Pune, Maharashtra 410100',
      },
      { particulars: 'Contact', information: '020 4520 25200 || 09810250XXX' },
      { particulars: 'E-Mail', information: 'info@jmdtextiles.com' },
      { particulars: 'FY', information: '2023-24' },
      { particulars: 'Other details', information: 'As default' },
    ],
    groupMasters: [
      { subGroup: 'Labour Cost Expenses', primaryGroup: 'Direct Expenses' },
      { subGroup: 'Royalty & Other Charges', primaryGroup: 'Direct Expenses' },
      { subGroup: 'Travelling & Conveyance', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Employee Cost Expenses', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Employee Benefit Expenses', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Communication Expenses', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'IT Expenses', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Legal and Professional Expense', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Office Expenses', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Rates & Taxes', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Recruitment & Training Expenses', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Rent Expenses', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Sales & Marketing', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Utility Expenses', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Other Income', primaryGroup: 'Indirect Incomes' },
      { subGroup: 'Employee Payable', primaryGroup: 'Current Liabilities' },
      { subGroup: 'Employee Statutory Payments', primaryGroup: 'Current Liabilities' },
      { subGroup: 'Provision for Tax', primaryGroup: 'Current Liabilities' },
      { subGroup: 'Tangible Fixed Assets', primaryGroup: 'Fixed Assets' },
      { subGroup: 'In-Tangible Fixed Assets', primaryGroup: 'Fixed Assets' },
      { subGroup: 'FD with Banks', primaryGroup: 'Investments' },
      { subGroup: 'TDS Receivable', primaryGroup: 'Current Assets' },
      { subGroup: 'With Holding Tax', primaryGroup: 'Current Assets' },
    ],
  },
  {
    id: 'assign-02-sahyadri-electronics',
    number: 2,
    shortTitle: 'Assignment 2: Sahyadri Electronics',
    companyName: 'Sahyadri Electronics & Appliances Pvt Ltd',
    businessType: 'Electronics Trading & Retail',
    companyInfo: [
      { particulars: 'Name', information: 'Sahyadri Electronics & Appliances Pvt Ltd' },
      {
        particulars: 'Address',
        information: 'Plot 14, Shivaji Nagar Commercial Complex, Pune, Maharashtra 411005',
      },
      { particulars: 'Contact', information: '020 2553 4100 || 09822045XXX' },
      { particulars: 'E-Mail', information: 'accounts@sahyadrielectronics.in' },
      { particulars: 'FY', information: '2024-25' },
      { particulars: 'Other details', information: 'As default' },
    ],
    groupMasters: [
      { subGroup: 'Pune & Mumbai Retail Showrooms', primaryGroup: 'Branch / Divisions' },
      { subGroup: 'Directors Capital Contribution', primaryGroup: 'Capital Account' },
      { subGroup: 'Domestic Appliance Purchases', primaryGroup: 'Purchase Accounts' },
      { subGroup: 'Imported Electronics Purchases', primaryGroup: 'Purchase Accounts' },
      { subGroup: 'Retail Counter Sales', primaryGroup: 'Sales Accounts' },
      { subGroup: 'Corporate & B2B Bulk Sales', primaryGroup: 'Sales Accounts' },
      { subGroup: 'Extended Warranty Service Income', primaryGroup: 'Direct Incomes' },
      { subGroup: 'Dealer Target Rebate Income', primaryGroup: 'Indirect Incomes' },
      { subGroup: 'Inward Freight & Octroi Charges', primaryGroup: 'Direct Expenses' },
      { subGroup: 'Home Delivery & Installation Charges', primaryGroup: 'Direct Expenses' },
      { subGroup: 'After-Sales Repair & Servicing', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Payment Gateway & POS Charges', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Maharashtra Credit Customers', primaryGroup: 'Sundry Debtors' },
      { subGroup: 'National Brand Distributors', primaryGroup: 'Sundry Creditors' },
      { subGroup: 'Working Capital Cash Credit', primaryGroup: 'Bank OD A/c' },
      { subGroup: 'Finished Electronics Inventory', primaryGroup: 'Stock-in-Hand' },
    ],
  },
  {
    id: 'assign-03-ganesh-agro',
    number: 3,
    shortTitle: 'Assignment 3: Shree Ganesh Agro',
    companyName: 'Shree Ganesh Agro Foods LLP',
    businessType: 'Food Processing & Manufacturing',
    companyInfo: [
      { particulars: 'Name', information: 'Shree Ganesh Agro Foods LLP' },
      {
        particulars: 'Address',
        information: 'Sector C-18, Satpur MIDC Industrial Area, Nashik, Maharashtra 422007',
      },
      { particulars: 'Contact', information: '0253 235 8900 || 09423078XXX' },
      { particulars: 'E-Mail', information: 'info@ganeshagrofoods.com' },
      { particulars: 'FY', information: '2024-25' },
      { particulars: 'Other details', information: 'As default' },
    ],
    groupMasters: [
      { subGroup: 'General & Capital Reserves', primaryGroup: 'Reserves & Surplus' },
      { subGroup: 'Term Loan for Plant Expansion', primaryGroup: 'Secured Loans' },
      { subGroup: 'Partners Unsecured Borrowings', primaryGroup: 'Unsecured Loans' },
      { subGroup: 'Scheduled Commercial Banks', primaryGroup: 'Bank Accounts' },
      { subGroup: 'Plant & Branch Petty Cash', primaryGroup: 'Cash-in-Hand' },
      { subGroup: 'MIDC Land & Lease Deposits', primaryGroup: 'Deposits (Asset)' },
      { subGroup: 'Farmer Crop & Mandi Advances', primaryGroup: 'Loans & Advances (Asset)' },
      { subGroup: 'GST Output & Input Ledgers', primaryGroup: 'Duties & Taxes' },
      { subGroup: 'Gratuity & Bonus Provisions', primaryGroup: 'Provisions' },
      { subGroup: 'Pre-Operative Incorporation Costs', primaryGroup: 'Misc. Expenses (ASSET)' },
      { subGroup: 'Unreconciled Bank Clearing', primaryGroup: 'Suspense A/c' },
      { subGroup: 'Factory Power & Boiler Fuel', primaryGroup: 'Direct Expenses' },
      { subGroup: 'Food-Grade Packaging & Labelling', primaryGroup: 'Direct Expenses' },
      { subGroup: 'FSSAI Quality Lab & Testing', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'Cold Chain Fleet Insurance', primaryGroup: 'Indirect Expenses' },
      { subGroup: 'By-Product & Agro Scrap Realisation', primaryGroup: 'Indirect Incomes' },
    ],
  },
];
