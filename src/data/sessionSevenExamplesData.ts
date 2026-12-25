/**
 * Session 07 (7.3): 7 Journal Entry & Voucher Practical Examples
 *
 * Complete 92-transaction Tally Prime voucher register dataset across 7 structured examples:
 *   Example 1: Basic Trading & Banking Operations (12 transactions)
 *   Example 2: Compound Entries, Assets, & Drawings (12 transactions)
 *   Example 3: Trade Discounts & Cash Discounts (14 transactions)
 *   Example 4: Comprehensive Operating Expenses (14 transactions)
 *   Example 5: Indirect Incomes & Banking (10 transactions)
 *   Example 6: Returns (Debit Note & Credit Note) (13 transactions)
 *   Example 7: Dated Transactions & Bill Allocations (17 transactions)
 *
 * Every transaction includes exact Tally Prime Voucher Type, shortcut key,
 * balanced Dr/Cr ledger lines with Tally Group & Indian rupee amounts,
 * plus an authentic Tally Prime Narration in English & Marathi-English.
 */

export type PracticalVoucherType =
  | 'Receipt'
  | 'Contra'
  | 'Payment'
  | 'Purchase'
  | 'Sales'
  | 'Journal'
  | 'Debit Note'
  | 'Credit Note';

export interface PracticalVoucherLine {
  dc: 'Dr' | 'Cr';
  ledgerName: string;
  tallyGroup: string;
  amount: number;
}

export interface PracticalVoucherEntry {
  id: string;
  ref: string;
  date?: string;
  billRef?: string;
  description: string;
  voucherType: PracticalVoucherType;
  shortcut: string;
  voucherNote?: string;
  lines: PracticalVoucherLine[];
  narrationEn: string;
  narrationMr: string;
}

export interface PracticalVoucherExample {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  companyHint: string;
  focusEn: string;
  focusMr: string;
  entries: PracticalVoucherEntry[];
}

const SHORTCUTS: Record<PracticalVoucherType, string> = {
  Contra: 'F4',
  Payment: 'F5',
  Receipt: 'F6',
  Journal: 'F7',
  Sales: 'F8',
  Purchase: 'F9',
  'Debit Note': 'Alt+F5',
  'Credit Note': 'Alt+F6',
};

function entry(
  id: string,
  ref: string,
  description: string,
  voucherType: PracticalVoucherType,
  lines: PracticalVoucherLine[],
  narrationEn: string,
  narrationMr: string,
  extra?: { date?: string; billRef?: string; voucherNote?: string }
): PracticalVoucherEntry {
  return {
    id,
    ref,
    description,
    voucherType,
    shortcut: SHORTCUTS[voucherType],
    lines,
    narrationEn,
    narrationMr,
    ...extra,
  };
}

export const SESSION_07_PRACTICAL_EXAMPLES: PracticalVoucherExample[] = [
  // =========================================================================
  // EXAMPLE 1: Basic Trading & Banking Operations (12 Transactions)
  // =========================================================================
  {
    id: 'ex-01-basic-trading',
    number: 1,
    title: 'Example 1: Basic Trading & Banking Operations',
    shortTitle: 'Basic Trading & Banking',
    companyHint: 'Sangam Electronic',
    focusEn: 'Capital introduction, cash deposit & withdrawal (Contra), cash/credit purchase & sales, and party settlements.',
    focusMr: 'भांडवल सुरुवात, बँकेत रोख जमा व काढणे (Contra), रोख/उधार खरेदी-विक्री आणि पार्टीचे पेमेंट व वसुली.',
    entries: [
      entry(
        'ex1-01',
        '1',
        'Sangam Electronic (Capital) Started Business With Cash Rs 5,00,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 500000 },
          { dc: 'Cr', ledgerName: 'Sangam Electronic (Capital)', tallyGroup: 'Capital Account', amount: 500000 },
        ],
        'Being business started by Sangam Electronic with cash introduced as capital ₹5,00,000.',
        'Sangam Electronic ने ₹5,00,000 रोख भांडवल आणून व्यवसाय सुरू केला.'
      ),
      entry(
        'ex1-02',
        '2',
        'Cash Deposit In Bank Of Baroda 20,000',
        'Contra',
        [
          { dc: 'Dr', ledgerName: 'Bank of Baroda', tallyGroup: 'Bank Accounts', amount: 20000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 20000 },
        ],
        'Being cash ₹20,000 deposited into Bank of Baroda account.',
        'Bank of Baroda खात्यात ₹20,000 रोख रक्कम जमा केली.'
      ),
      entry(
        'ex1-03',
        '3',
        'Cash Withdrawal From Bank Of Baroda 15,000',
        'Contra',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 15000 },
          { dc: 'Cr', ledgerName: 'Bank of Baroda', tallyGroup: 'Bank Accounts', amount: 15000 },
        ],
        'Being cash ₹15,000 withdrawn from Bank of Baroda for office use.',
        'ऑफिसच्या कामासाठी Bank of Baroda मधून ₹15,000 रोख काढले.'
      ),
      entry(
        'ex1-04',
        '4',
        'Purchased Goods From Sumit Pvt Ltd On Credit 1,15,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 115000 },
          { dc: 'Cr', ledgerName: 'Sumit Pvt Ltd', tallyGroup: 'Sundry Creditors', amount: 115000 },
        ],
        'Being goods purchased on credit from Sumit Pvt Ltd worth ₹1,15,000.',
        'Sumit Pvt Ltd कडून ₹1,15,000 चा माल उधारीवर खरेदी केला.'
      ),
      entry(
        'ex1-05',
        '5',
        'Purchased Goods In Cash 2,00,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 200000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 200000 },
        ],
        'Being goods purchased against immediate cash payment of ₹2,00,000.',
        '₹2,00,000 रोख देऊन विक्रीसाठी माल खरेदी केला.'
      ),
      entry(
        'ex1-06',
        '6',
        'Sale Goods To Deep Bajwal On Credit 85,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Deep Bajwal', tallyGroup: 'Sundry Debtors', amount: 85000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 85000 },
        ],
        'Being goods sold on credit to Deep Bajwal amounting to ₹85,000.',
        'Deep Bajwal ला ₹85,000 चा माल उधारीवर विकला.'
      ),
      entry(
        'ex1-07',
        '7',
        'Sale Goods On Cash 50,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 50000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 50000 },
        ],
        'Being goods sold for cash amounting to ₹50,000.',
        '₹50,000 चा माल रोख रकमेवर विकला.'
      ),
      entry(
        'ex1-08',
        '8',
        'Cash Received From Deep Bajwal 80,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 80000 },
          { dc: 'Cr', ledgerName: 'Deep Bajwal', tallyGroup: 'Sundry Debtors', amount: 80000 },
        ],
        'Being cash ₹80,000 received from Deep Bajwal against outstanding dues.',
        'Deep Bajwal कडून थकित बिलापोटी ₹80,000 रोख मिळाले.'
      ),
      entry(
        'ex1-09',
        '9',
        'Cash Paid To Sumit Pvt Ltd 65,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Sumit Pvt Ltd', tallyGroup: 'Sundry Creditors', amount: 65000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 65000 },
        ],
        'Being part payment of ₹65,000 made in cash to Sumit Pvt Ltd.',
        'Sumit Pvt Ltd चे देणे भागवण्यासाठी ₹65,000 रोख दिले.'
      ),
      entry(
        'ex1-10',
        '10',
        'Purchased Goods In Cash 20,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 20000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 20000 },
        ],
        'Being goods purchased in cash worth ₹20,000.',
        '₹20,000 चा माल रोख रकमेवर खरेदी केला.'
      ),
      entry(
        'ex1-11',
        '11',
        'Sale Goods On Cash 16,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 16000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 16000 },
        ],
        'Being goods sold against cash receipt of ₹16,000.',
        '₹16,000 चा माल रोखीने विकला.'
      ),
      entry(
        'ex1-12',
        '12',
        'Cash Withdrawal From Bank Of Baroda 5,000',
        'Contra',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 5000 },
          { dc: 'Cr', ledgerName: 'Bank of Baroda', tallyGroup: 'Bank Accounts', amount: 5000 },
        ],
        'Being cash ₹5,000 withdrawn from Bank of Baroda for office use.',
        'ऑफिसच्या कामासाठी Bank of Baroda मधून ₹5,000 रोख काढले.'
      ),
    ],
  },

  // =========================================================================
  // EXAMPLE 2: Compound Entries, Assets, & Drawings (12 Transactions)
  // =========================================================================
  {
    id: 'ex-02-compound-assets-drawings',
    number: 2,
    title: 'Example 2: Compound Entries, Assets, & Drawings',
    shortTitle: 'Compound, Assets & Drawings',
    companyHint: 'Amit Pvt Ltd',
    focusEn: 'Compound capital with multiple assets, bank loans, credit fixed assets in Journal (F7), cash vs. goods drawings, and loan repayment.',
    focusMr: 'अनेक मालमत्तांसह भांडवल, बँक कर्ज, उधारीवर Fixed Assets (Journal F7), रोख व माल Drawings आणि कर्ज परतफेड.',
    entries: [
      entry(
        'ex2-A',
        'A',
        'Amit Pvt Ltd Started Business with multiple assets',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 200000 },
          { dc: 'Dr', ledgerName: 'Furniture', tallyGroup: 'Fixed Assets', amount: 100000 },
          { dc: 'Dr', ledgerName: 'Building', tallyGroup: 'Fixed Assets', amount: 500000 },
          { dc: 'Dr', ledgerName: 'Machinery', tallyGroup: 'Fixed Assets', amount: 85000 },
          { dc: 'Cr', ledgerName: 'Amit Pvt Ltd (Capital)', tallyGroup: 'Capital Account', amount: 885000 },
        ],
        'Being business commenced by Amit Pvt Ltd with Cash ₹2,00,000, Furniture ₹1,00,000, Building ₹5,00,000, and Machinery ₹85,000 as total capital ₹8,85,000.',
        'Amit Pvt Ltd ने रोख ₹2,00,000, Furniture ₹1,00,000, Building ₹5,00,000 आणि Machinery ₹85,000 (एकूण ₹8,85,000 भांडवल) आणून व्यवसाय सुरू केला.',
        { voucherNote: 'or Journal' }
      ),
      entry(
        'ex2-B',
        'B',
        'Loan Taken (Cash) From Yes Bank 3,00,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 300000 },
          { dc: 'Cr', ledgerName: 'Yes Bank Loan', tallyGroup: 'Loans (Liability)', amount: 300000 },
        ],
        'Being business loan of ₹3,00,000 received in cash from Yes Bank.',
        'Yes Bank कडून ₹3,00,000 चे व्यवसाय कर्ज रोख स्वरूपात घेतले.'
      ),
      entry(
        'ex2-C',
        'C',
        'Loan Taken (Cash) From SBI Bank 1,50,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 150000 },
          { dc: 'Cr', ledgerName: 'SBI Bank Loan', tallyGroup: 'Loans (Liability)', amount: 150000 },
        ],
        'Being business loan of ₹1,50,000 received in cash from SBI Bank.',
        'SBI Bank कडून ₹1,50,000 चे व्यवसाय कर्ज रोख स्वरूपात घेतले.'
      ),
      entry(
        'ex2-D',
        'D',
        'Sofa Set Purchased From Pooja Furniture On Credit 60,000',
        'Journal',
        [
          { dc: 'Dr', ledgerName: 'Sofa Set (Furniture)', tallyGroup: 'Fixed Assets', amount: 60000 },
          { dc: 'Cr', ledgerName: 'Pooja Furniture', tallyGroup: 'Sundry Creditors', amount: 60000 },
        ],
        'Being Sofa Set (Fixed Asset) purchased on credit from Pooja Furniture for ₹60,000.',
        'Pooja Furniture कडून ₹60,000 चा सोफा सेट (Fixed Asset) उधारीवर खरेदी केला.'
      ),
      entry(
        'ex2-E',
        'E',
        'Chair And Table Purchased From Sara Furniture On Credit 20,000',
        'Journal',
        [
          { dc: 'Dr', ledgerName: 'Chair & Table', tallyGroup: 'Fixed Assets', amount: 20000 },
          { dc: 'Cr', ledgerName: 'Sara Furniture', tallyGroup: 'Sundry Creditors', amount: 20000 },
        ],
        'Being Chair & Table purchased on credit from Sara Furniture for office use worth ₹20,000.',
        'ऑफिसच्या वापरासाठी Sara Furniture कडून ₹20,000 च्या खुर्च्या व टेबल उधारीवर घेतले.'
      ),
      entry(
        'ex2-F',
        'F',
        'Purchased Goods In Cash 1,50,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 150000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 150000 },
        ],
        'Being trading goods purchased in cash for ₹1,50,000.',
        '₹1,50,000 रोख देऊन विक्रीचा माल खरेदी केला.'
      ),
      entry(
        'ex2-G',
        'G',
        'Sale Goods On Cash 75,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 75000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 75000 },
        ],
        'Being goods sold for immediate cash of ₹75,000.',
        '₹75,000 चा माल रोख रकमेवर विकला.'
      ),
      entry(
        'ex2-H',
        'H',
        'Cash Deposit In Bank Of India 15,000',
        'Contra',
        [
          { dc: 'Dr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 15000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 15000 },
        ],
        'Being cash ₹15,000 deposited into Bank of India account.',
        'Bank of India खात्यात ₹15,000 रोख जमा केले.'
      ),
      entry(
        'ex2-I',
        'I',
        'Cash Draw From Business For Personal Use (Drawing) 5,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Drawings A/c', tallyGroup: 'Capital Account', amount: 5000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 5000 },
        ],
        'Being cash ₹5,000 withdrawn by proprietor from business for personal use.',
        'मालकाने वैयक्तिक वापरासाठी व्यवसायातून ₹5,000 रोख काढले (Drawings).'
      ),
      entry(
        'ex2-J',
        'J',
        'Goods Taken For Personal Use (Drawing) 6,000',
        'Journal',
        [
          { dc: 'Dr', ledgerName: 'Drawings A/c', tallyGroup: 'Capital Account', amount: 6000 },
          { dc: 'Cr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 6000 },
        ],
        'Being goods costing ₹6,000 withdrawn by proprietor for personal use, adjusted against Purchases.',
        'मालकाने वैयक्तिक वापरासाठी ₹6,000 चा माल नेल्याची Journal नोंद केली.'
      ),
      entry(
        'ex2-K',
        'K',
        'Purchase Mahindra Tempo On Credit From Sonalika Vehicle 3,00,000',
        'Journal',
        [
          { dc: 'Dr', ledgerName: 'Mahindra Tempo', tallyGroup: 'Fixed Assets', amount: 300000 },
          { dc: 'Cr', ledgerName: 'Sonalika Vehicle', tallyGroup: 'Sundry Creditors', amount: 300000 },
        ],
        'Being Mahindra Tempo (Fixed Asset) purchased on credit from Sonalika Vehicle for ₹3,00,000.',
        'Sonalika Vehicle कडून ₹3,00,000 चा महिंद्रा टेम्पो (Fixed Asset) उधारीवर खरेदी केला.'
      ),
      entry(
        'ex2-L',
        'L',
        'Cash Paid To SBI Bank 1,00,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'SBI Bank Loan', tallyGroup: 'Loans (Liability)', amount: 100000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 100000 },
        ],
        'Being part repayment of ₹1,00,000 made in cash toward SBI Bank Loan.',
        'SBI Bank कर्जाची ₹1,00,000 अंशतः परतफेड रोख रकमेने केली.'
      ),
    ],
  },

  // =========================================================================
  // EXAMPLE 3: Trade Discounts & Cash Discounts (14 Transactions)
  // =========================================================================
  {
    id: 'ex-03-discounts',
    number: 3,
    title: 'Example 3: Trade Discounts & Cash Discounts',
    shortTitle: 'Trade & Cash Discounts',
    companyHint: 'Sumit',
    focusEn: 'Compound Receipt (Discount Allowed — Indirect Expense) and Compound Payment (Discount Received — Indirect Income) during full bill settlements.',
    focusMr: 'पूर्ण बिल सेटलमेंट करताना Discount Allowed (Receipt F6) आणि Discount Received (Payment F5) च्या compound नोंदी.',
    entries: [
      entry(
        'ex3-A',
        'A',
        'Sumit (Capital) Started Business With Cash Rs 4,00,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 400000 },
          { dc: 'Cr', ledgerName: 'Sumit (Capital)', tallyGroup: 'Capital Account', amount: 400000 },
        ],
        'Being business started by Sumit with cash capital of ₹4,00,000.',
        'सुमितने ₹4,00,000 रोख भांडवल आणून व्यवसाय सुरू केला.'
      ),
      entry(
        'ex3-B',
        'B',
        'Cash Deposit In Bank Of India 60,000',
        'Contra',
        [
          { dc: 'Dr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 60000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 60000 },
        ],
        'Being cash ₹60,000 deposited into Bank of India account.',
        'Bank of India खात्यात ₹60,000 रोख जमा केले.'
      ),
      entry(
        'ex3-C',
        'C',
        'Purchased Goods From Sahil Pvt Ltd On Credit 1,50,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 150000 },
          { dc: 'Cr', ledgerName: 'Sahil Pvt Ltd', tallyGroup: 'Sundry Creditors', amount: 150000 },
        ],
        'Being goods purchased on credit from Sahil Pvt Ltd for ₹1,50,000.',
        'Sahil Pvt Ltd कडून ₹1,50,000 चा माल उधारीवर खरेदी केला.'
      ),
      entry(
        'ex3-D',
        'D',
        'Sale Goods To Shital Pvt Ltd On Credit 1,00,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Shital Pvt Ltd', tallyGroup: 'Sundry Debtors', amount: 100000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 100000 },
        ],
        'Being goods sold on credit to Shital Pvt Ltd for ₹1,00,000.',
        'Shital Pvt Ltd ला ₹1,00,000 चा माल उधारीवर विकला.'
      ),
      entry(
        'ex3-E',
        'E',
        'Received Cash from Shital Pvt Ltd Rs 95,000 and Discount Given 5,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 95000 },
          { dc: 'Dr', ledgerName: 'Discount Allowed', tallyGroup: 'Indirect Expenses', amount: 5000 },
          { dc: 'Cr', ledgerName: 'Shital Pvt Ltd', tallyGroup: 'Sundry Debtors', amount: 100000 },
        ],
        'Being cash ₹95,000 received from Shital Pvt Ltd in full settlement of ₹1,00,000 after allowing ₹5,000 cash discount.',
        'Shital Pvt Ltd कडून ₹1,00,000 च्या बिलापोटी ₹95,000 रोख मिळाले व ₹5,000 रोख सूट दिली.'
      ),
      entry(
        'ex3-F',
        'F',
        'Paid Cash to Sahil Pvt Ltd Rs 1,45,000 and Discount Received 5,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Sahil Pvt Ltd', tallyGroup: 'Sundry Creditors', amount: 150000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 145000 },
          { dc: 'Cr', ledgerName: 'Discount Received', tallyGroup: 'Indirect Incomes', amount: 5000 },
        ],
        'Being cash ₹1,45,000 paid to Sahil Pvt Ltd in full settlement of ₹1,50,000 and ₹5,000 discount received.',
        'Sahil Pvt Ltd ला ₹1,50,000 च्या बिलापोटी ₹1,45,000 रोख दिले व ₹5,000 सूट मिळाली.'
      ),
      entry(
        'ex3-G',
        'G',
        'Purchased Goods From Suman Electronics On Credit 50,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 50000 },
          { dc: 'Cr', ledgerName: 'Suman Electronics', tallyGroup: 'Sundry Creditors', amount: 50000 },
        ],
        'Being goods purchased on credit from Suman Electronics worth ₹50,000.',
        'Suman Electronics कडून ₹50,000 चा माल उधारीवर खरेदी केला.'
      ),
      entry(
        'ex3-H',
        'H',
        'Sale Goods To Kapil Electronics On Credit 2,00,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Kapil Electronics', tallyGroup: 'Sundry Debtors', amount: 200000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 200000 },
        ],
        'Being goods sold on credit to Kapil Electronics amounting to ₹2,00,000.',
        'Kapil Electronics ला ₹2,00,000 चा माल उधारीवर विकला.'
      ),
      entry(
        'ex3-I',
        'I',
        'Received Cash from Kapil Electronics Rs 1,90,000 and Discount Given 10,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 190000 },
          { dc: 'Dr', ledgerName: 'Discount Allowed', tallyGroup: 'Indirect Expenses', amount: 10000 },
          { dc: 'Cr', ledgerName: 'Kapil Electronics', tallyGroup: 'Sundry Debtors', amount: 200000 },
        ],
        'Being cash ₹1,90,000 received from Kapil Electronics in full settlement of ₹2,00,000 with ₹10,000 cash discount allowed.',
        'Kapil Electronics कडून ₹2,00,000 पोटी ₹1,90,000 रोख मिळाले व ₹10,000 सूट दिली.'
      ),
      entry(
        'ex3-J',
        'J',
        'Paid Cash to Suman Electronics Rs 48,000 and Discount Received 2,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Suman Electronics', tallyGroup: 'Sundry Creditors', amount: 50000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 48000 },
          { dc: 'Cr', ledgerName: 'Discount Received', tallyGroup: 'Indirect Incomes', amount: 2000 },
        ],
        'Being cash ₹48,000 paid to Suman Electronics in full settlement of ₹50,000 and ₹2,000 discount received.',
        'Suman Electronics ला ₹50,000 पोटी ₹48,000 रोख दिले व ₹2,000 सूट मिळाली.'
      ),
      entry(
        'ex3-K',
        'K',
        'Purchased Goods From Rajiv On Credit 30,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 30000 },
          { dc: 'Cr', ledgerName: 'Rajiv', tallyGroup: 'Sundry Creditors', amount: 30000 },
        ],
        'Being goods purchased on credit from Rajiv worth ₹30,000.',
        'Rajiv कडून ₹30,000 चा माल उधारीवर खरेदी केला.'
      ),
      entry(
        'ex3-L',
        'L',
        'Sale Goods To Sandeep On Credit 40,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Sandeep', tallyGroup: 'Sundry Debtors', amount: 40000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 40000 },
        ],
        'Being goods sold on credit to Sandeep worth ₹40,000.',
        'Sandeep ला ₹40,000 चा माल उधारीवर विकला.'
      ),
      entry(
        'ex3-M',
        'M',
        'Received Cash from Sandeep Rs 39,000 and Discount Given 1,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 39000 },
          { dc: 'Dr', ledgerName: 'Discount Allowed', tallyGroup: 'Indirect Expenses', amount: 1000 },
          { dc: 'Cr', ledgerName: 'Sandeep', tallyGroup: 'Sundry Debtors', amount: 40000 },
        ],
        'Being cash ₹39,000 received from Sandeep in full settlement of ₹40,000 after ₹1,000 discount allowed.',
        'Sandeep कडून ₹40,000 पोटी ₹39,000 रोख मिळाले व ₹1,000 सूट दिली.'
      ),
      entry(
        'ex3-N',
        'N',
        'Paid Cash to Rajiv Rs 27,000 and Discount Received 3,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Rajiv', tallyGroup: 'Sundry Creditors', amount: 30000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 27000 },
          { dc: 'Cr', ledgerName: 'Discount Received', tallyGroup: 'Indirect Incomes', amount: 3000 },
        ],
        'Being cash ₹27,000 paid to Rajiv in full settlement of ₹30,000 and ₹3,000 cash discount received.',
        'Rajiv ला ₹30,000 पोटी ₹27,000 रोख दिले व ₹3,000 सूट मिळाली.'
      ),
    ],
  },

  // =========================================================================
  // EXAMPLE 4: Comprehensive Operating Expenses (14 Transactions)
  // =========================================================================
  {
    id: 'ex-04-operating-expenses',
    number: 4,
    title: 'Example 4: Comprehensive Operating Expenses',
    shortTitle: 'Operating Expenses',
    companyHint: 'Soham Pvt Ltd',
    focusEn: 'Distinguishing Indirect Expenses vs. Direct Expenses (Wages) paid via Cash and Bank of India cheques using Payment (F5).',
    focusMr: 'रोख आणि Bank of India च्या चेकने भरलेले विविध Indirect Expenses आणि Direct Expense (Wages) यांच्या Payment (F5) नोंदी.',
    entries: [
      entry(
        'ex4-A',
        'A',
        'Soham Pvt Ltd Started Business with Multiple Assets',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 600000 },
          { dc: 'Dr', ledgerName: 'Furniture', tallyGroup: 'Fixed Assets', amount: 200000 },
          { dc: 'Dr', ledgerName: 'Building', tallyGroup: 'Fixed Assets', amount: 900000 },
          { dc: 'Dr', ledgerName: 'Machinery', tallyGroup: 'Fixed Assets', amount: 95000 },
          { dc: 'Dr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 630000 },
          { dc: 'Cr', ledgerName: 'Soham Pvt Ltd (Capital)', tallyGroup: 'Capital Account', amount: 2425000 },
        ],
        'Being business commenced by Soham Pvt Ltd with Cash, Bank of India balance, Furniture, Building, and Machinery totaling ₹24,25,000 capital.',
        'Soham Pvt Ltd ने Cash, Bank of India, Furniture, Building व Machinery असे एकूण ₹24,25,000 भांडवल आणून व्यवसाय सुरू केला.',
        { voucherNote: 'or Journal' }
      ),
      entry(
        'ex4-B',
        'B',
        'Purchased Goods In Cash 3,50,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 350000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 350000 },
        ],
        'Being goods purchased against cash payment of ₹3,50,000.',
        '₹3,50,000 रोख देऊन माल खरेदी केला.'
      ),
      entry(
        'ex4-C',
        'C',
        'Sale Goods On Cash 4,50,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 450000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 450000 },
        ],
        'Being goods sold for cash amounting to ₹4,50,000.',
        '₹4,50,000 चा माल रोख रकमेवर विकला.'
      ),
      entry(
        'ex4-D',
        'D',
        'Electricity Bill Paid by Cheque (Bank of India) 15,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Electricity Expenses', tallyGroup: 'Indirect Expenses', amount: 15000 },
          { dc: 'Cr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 15000 },
        ],
        'Being electricity bill of ₹15,000 paid via Bank of India cheque.',
        '₹15,000 चे वीज बिल Bank of India च्या चेकने भरले.'
      ),
      entry(
        'ex4-E',
        'E',
        'Water Bill Paid by Cheque (Bank of India) 9,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Water Bill Expenses', tallyGroup: 'Indirect Expenses', amount: 9000 },
          { dc: 'Cr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 9000 },
        ],
        'Being water bill charges of ₹9,000 paid via Bank of India cheque.',
        '₹9,000 चे पाणी बिल Bank of India च्या चेकने भरले.'
      ),
      entry(
        'ex4-F',
        'F',
        'Stationery Expense Paid in Cash 2,500',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Stationery Expenses', tallyGroup: 'Indirect Expenses', amount: 2500 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 2500 },
        ],
        'Being office stationery expenses of ₹2,500 paid in cash.',
        'ऑफिस स्टेशनरीचा ₹2,500 खर्च रोख भरला.'
      ),
      entry(
        'ex4-G',
        'G',
        'Building Rent Paid in Cash 20,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Rent Paid', tallyGroup: 'Indirect Expenses', amount: 20000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 20000 },
        ],
        'Being building rent of ₹20,000 paid in cash.',
        'इमारतीचे ₹20,000 भाडे रोख दिले.'
      ),
      entry(
        'ex4-H',
        'H',
        'Salary Paid to Staff in Cash 60,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Salary A/c', tallyGroup: 'Indirect Expenses', amount: 60000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 60000 },
        ],
        'Being staff salaries of ₹60,000 paid in cash.',
        'कर्मचाऱ्यांचा ₹60,000 पगार रोख दिला.'
      ),
      entry(
        'ex4-I',
        'I',
        'Advertisement Expenses Paid by Cheque (Bank of India) 13,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Advertisement Exp', tallyGroup: 'Indirect Expenses', amount: 13000 },
          { dc: 'Cr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 13000 },
        ],
        'Being advertisement expenses of ₹13,000 paid through Bank of India cheque.',
        'जाहिरातीचा ₹13,000 खर्च Bank of India च्या चेकने भरला.'
      ),
      entry(
        'ex4-J',
        'J',
        'Machinery Repairing Exp Paid by Cheque (Bank of India) 23,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Repairs & Maintenance', tallyGroup: 'Indirect Expenses', amount: 23000 },
          { dc: 'Cr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 23000 },
        ],
        'Being machinery repairing expenses of ₹23,000 paid by Bank of India cheque.',
        'मशीनरी दुरुस्तीचा ₹23,000 खर्च Bank of India च्या चेकने भरला.'
      ),
      entry(
        'ex4-K',
        'K',
        'Newspaper Exp Paid in Cash 690',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Newspaper Expenses', tallyGroup: 'Indirect Expenses', amount: 690 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 690 },
        ],
        'Being newspaper subscription expense of ₹690 paid in cash.',
        'वर्तमानपत्राचे ₹690 बिल रोख भरले.'
      ),
      entry(
        'ex4-L',
        'L',
        'Tea Expenses Paid in Cash 850',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Staff Welfare / Tea Exp', tallyGroup: 'Indirect Expenses', amount: 850 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 850 },
        ],
        'Being office tea and refreshment expenses of ₹850 paid in cash.',
        'ऑफिस चहा-पाण्याचा ₹850 खर्च रोख भरला.'
      ),
      entry(
        'ex4-M',
        'M',
        'Internet Bill Paid by Cheque (Bank of India) 3,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Internet Expenses', tallyGroup: 'Indirect Expenses', amount: 3000 },
          { dc: 'Cr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 3000 },
        ],
        'Being broadband internet bill of ₹3,000 paid via Bank of India cheque.',
        'इंटरनेटचे ₹3,000 बिल Bank of India च्या चेकने भरले.'
      ),
      entry(
        'ex4-N',
        'N',
        'Wages Paid to Shantabai in Cash 1,600',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Wages A/c', tallyGroup: 'Direct Expenses', amount: 1600 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 1600 },
        ],
        'Being direct labour wages of ₹1,600 paid in cash to Shantabai.',
        'शांताबाई यांना ₹1,600 मजुरी (Wages) रोख दिली.'
      ),
    ],
  },

  // =========================================================================
  // EXAMPLE 5: Indirect Incomes & Banking (10 Transactions)
  // =========================================================================
  {
    id: 'ex-05-indirect-incomes',
    number: 5,
    title: 'Example 5: Indirect Incomes & Banking',
    shortTitle: 'Indirect Incomes & Banking',
    companyHint: 'Divya Pvt Ltd',
    focusEn: 'Recording Cash & Cheque Receipts for Commission, Interest, Rent, Fees, Brokerage, Discount, Old Asset disposal, and Yes Bank Contra entries.',
    focusMr: 'कमिशन, व्याज, भाडे, फी, दलाली, सूट आणि जुने फर्निचर विक्री (Receipt F6) तसेच Yes Bank चे Contra व्यवहार.',
    entries: [
      entry(
        'ex5-A',
        'A',
        'Divya Pvt Ltd Started Business with Multiple Assets',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 600000 },
          { dc: 'Dr', ledgerName: 'Furniture', tallyGroup: 'Fixed Assets', amount: 200000 },
          { dc: 'Dr', ledgerName: 'Building', tallyGroup: 'Fixed Assets', amount: 900000 },
          { dc: 'Dr', ledgerName: 'Machinery', tallyGroup: 'Fixed Assets', amount: 95000 },
          { dc: 'Dr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 630000 },
          { dc: 'Cr', ledgerName: 'Divya Pvt Ltd (Capital)', tallyGroup: 'Capital Account', amount: 2425000 },
        ],
        'Being business commenced by Divya Pvt Ltd with Cash, Bank of India, Furniture, Building, and Machinery totaling ₹24,25,000 capital.',
        'Divya Pvt Ltd ने विविध मालमत्ता व रोख मिळून एकूण ₹24,25,000 भांडवलासह व्यवसाय सुरू केला.'
      ),
      entry(
        'ex5-B',
        'B',
        'Received Commission From Sumit in Cash 9,600',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 9600 },
          { dc: 'Cr', ledgerName: 'Commission Received', tallyGroup: 'Indirect Incomes', amount: 9600 },
        ],
        'Being commission income of ₹9,600 received in cash from Sumit.',
        'सुमितकडून ₹9,600 कमिशन रोख मिळाले.'
      ),
      entry(
        'ex5-C',
        'C',
        'Received Interest From Ashutosh in Cash 600',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 600 },
          { dc: 'Cr', ledgerName: 'Interest Received', tallyGroup: 'Indirect Incomes', amount: 600 },
        ],
        'Being interest income of ₹600 received in cash from Ashutosh.',
        'आशुतोषकडून ₹600 व्याज रोख मिळाले.'
      ),
      entry(
        'ex5-D',
        'D',
        'Received Rent From Bipin in Cash 6,600',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 6600 },
          { dc: 'Cr', ledgerName: 'Rent Received', tallyGroup: 'Indirect Incomes', amount: 6600 },
        ],
        'Being rent income of ₹6,600 received in cash from Bipin.',
        'बिपिनकडून ₹6,600 भाडे रोख मिळाले.'
      ),
      entry(
        'ex5-E',
        'E',
        'Sale Old Furniture (Income) in Cash 9,500',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 9500 },
          { dc: 'Cr', ledgerName: 'Furniture', tallyGroup: 'Fixed Assets', amount: 9500 },
        ],
        'Being old office furniture sold for ₹9,500 against immediate cash receipt.',
        'ऑफिसचे जुने फर्निचर ₹9,500 ला रोख विकून पैसे मिळाले.'
      ),
      entry(
        'ex5-F',
        'F',
        'Received Fees From Student by Cheque (Bank of India) 26,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 26000 },
          { dc: 'Cr', ledgerName: 'Fees Received', tallyGroup: 'Indirect Incomes', amount: 26000 },
        ],
        'Being student fees of ₹26,000 received by cheque and deposited into Bank of India.',
        'विद्यार्थ्यांकडून ₹26,000 फी चेकद्वारे मिळाली व Bank of India मध्ये जमा केली.'
      ),
      entry(
        'ex5-G',
        'G',
        'Received Brokerage From Amar by Cheque (Bank of India) 4,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Bank of India', tallyGroup: 'Bank Accounts', amount: 4000 },
          { dc: 'Cr', ledgerName: 'Brokerage Received', tallyGroup: 'Indirect Incomes', amount: 4000 },
        ],
        'Being brokerage income of ₹4,000 received from Amar via Bank of India cheque.',
        'अमरकडून ₹4,000 दलाली (Brokerage) चेकने मिळाली.'
      ),
      entry(
        'ex5-H',
        'H',
        'Received Discount in Cash 1,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 1000 },
          { dc: 'Cr', ledgerName: 'Discount Received', tallyGroup: 'Indirect Incomes', amount: 1000 },
        ],
        'Being cash discount of ₹1,000 received in cash.',
        '₹1,000 ची रोख सवलत (Discount Received) प्राप्त झाली.'
      ),
      entry(
        'ex5-I',
        'I',
        'Cash Deposit In Yes Bank 30,000',
        'Contra',
        [
          { dc: 'Dr', ledgerName: 'Yes Bank', tallyGroup: 'Bank Accounts', amount: 30000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 30000 },
        ],
        'Being cash ₹30,000 deposited into Yes Bank account.',
        'Yes Bank खात्यात ₹30,000 रोख जमा केले.'
      ),
      entry(
        'ex5-J',
        'J',
        'Cash Withdrawal From Yes Bank 25,000',
        'Contra',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 25000 },
          { dc: 'Cr', ledgerName: 'Yes Bank', tallyGroup: 'Bank Accounts', amount: 25000 },
        ],
        'Being cash ₹25,000 withdrawn from Yes Bank for business use.',
        'व्यवसायाच्या कामासाठी Yes Bank मधून ₹25,000 रोख काढले.'
      ),
    ],
  },

  // =========================================================================
  // EXAMPLE 6: Returns — Debit Note & Credit Note (13 Transactions)
  // =========================================================================
  {
    id: 'ex-06-returns',
    number: 6,
    title: 'Example 6: Returns (Debit Note & Credit Note)',
    shortTitle: 'Debit Note & Credit Note',
    companyHint: 'Disha Pvt Ltd',
    focusEn: 'Paired credit Purchase → Purchase Return (Debit Note Alt+F5) and credit Sales → Sales Return (Credit Note Alt+F6) workflows.',
    focusMr: 'उधार खरेदीनंतर Purchase Return (Debit Note Alt+F5) आणि उधार विक्रीनंतर Sales Return (Credit Note Alt+F6) चा सराव.',
    entries: [
      entry(
        'ex6-A',
        'A',
        'Disha Pvt Ltd Started Business with Cash 8,00,000 & Furniture 3,00,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 800000 },
          { dc: 'Dr', ledgerName: 'Furniture', tallyGroup: 'Fixed Assets', amount: 300000 },
          { dc: 'Cr', ledgerName: 'Disha Pvt Ltd (Capital)', tallyGroup: 'Capital Account', amount: 1100000 },
        ],
        'Being business started by Disha Pvt Ltd with Cash ₹8,00,000 and Furniture ₹3,00,000 (total capital ₹11,00,000).',
        'Disha Pvt Ltd ने रोख ₹8,00,000 व Furniture ₹3,00,000 (एकूण ₹11,00,000 भांडवल) आणून व्यवसाय सुरू केला.'
      ),
      entry(
        'ex6-B',
        'B',
        'Purchased Goods From Dhanashree Textiles On Credit 3,60,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 360000 },
          { dc: 'Cr', ledgerName: 'Dhanashree Textiles', tallyGroup: 'Sundry Creditors', amount: 360000 },
        ],
        'Being textile goods purchased on credit from Dhanashree Textiles for ₹3,60,000.',
        'Dhanashree Textiles कडून ₹3,60,000 चा कापड माल उधारीवर खरेदी केला.'
      ),
      entry(
        'ex6-C',
        'C',
        'Purchase Return to Dhanashree Textiles 60,000',
        'Debit Note',
        [
          { dc: 'Dr', ledgerName: 'Dhanashree Textiles', tallyGroup: 'Sundry Creditors', amount: 60000 },
          { dc: 'Cr', ledgerName: 'Purchase Return', tallyGroup: 'Purchase Accounts', amount: 60000 },
        ],
        'Being goods worth ₹60,000 returned to Dhanashree Textiles against Debit Note.',
        'Dhanashree Textiles ला ₹60,000 चा माल परत करून Debit Note नोंदवली.'
      ),
      entry(
        'ex6-D',
        'D',
        'Sold Goods To Mr Raj Sharma On Credit 2,00,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Mr Raj Sharma', tallyGroup: 'Sundry Debtors', amount: 200000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 200000 },
        ],
        'Being goods sold on credit to Mr Raj Sharma amounting to ₹2,00,000.',
        'Mr Raj Sharma यांना ₹2,00,000 चा माल उधारीवर विकला.'
      ),
      entry(
        'ex6-E',
        'E',
        'Sale Return from Mr Raj Sharma 50,000',
        'Credit Note',
        [
          { dc: 'Dr', ledgerName: 'Sales Return', tallyGroup: 'Sales Accounts', amount: 50000 },
          { dc: 'Cr', ledgerName: 'Mr Raj Sharma', tallyGroup: 'Sundry Debtors', amount: 50000 },
        ],
        'Being goods worth ₹50,000 returned by Mr Raj Sharma, Credit Note issued.',
        'Mr Raj Sharma यांनी ₹50,000 चा माल परत केला व Credit Note दिली.'
      ),
      entry(
        'ex6-F',
        'F',
        'Purchased Goods From Neha Varma Textiles On Credit 4,50,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 450000 },
          { dc: 'Cr', ledgerName: 'Neha Varma Textiles', tallyGroup: 'Sundry Creditors', amount: 450000 },
        ],
        'Being goods purchased on credit from Neha Varma Textiles for ₹4,50,000.',
        'Neha Varma Textiles कडून ₹4,50,000 चा माल उधारीवर खरेदी केला.'
      ),
      entry(
        'ex6-G',
        'G',
        'Purchase Return to Neha Varma Textiles 90,000',
        'Debit Note',
        [
          { dc: 'Dr', ledgerName: 'Neha Varma Textiles', tallyGroup: 'Sundry Creditors', amount: 90000 },
          { dc: 'Cr', ledgerName: 'Purchase Return', tallyGroup: 'Purchase Accounts', amount: 90000 },
        ],
        'Being goods worth ₹90,000 returned to Neha Varma Textiles via Debit Note.',
        'Neha Varma Textiles ला ₹90,000 चा माल परत करून Debit Note दिली.'
      ),
      entry(
        'ex6-H',
        'H',
        'Sold Goods To Disha and Sons On Credit 6,00,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Disha and Sons', tallyGroup: 'Sundry Debtors', amount: 600000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 600000 },
        ],
        'Being goods sold on credit to Disha and Sons worth ₹6,00,000.',
        'Disha and Sons ला ₹6,00,000 चा माल उधारीवर विकला.'
      ),
      entry(
        'ex6-I',
        'I',
        'Sale Return from Disha and Sons 80,000',
        'Credit Note',
        [
          { dc: 'Dr', ledgerName: 'Sales Return', tallyGroup: 'Sales Accounts', amount: 80000 },
          { dc: 'Cr', ledgerName: 'Disha and Sons', tallyGroup: 'Sundry Debtors', amount: 80000 },
        ],
        'Being goods worth ₹80,000 returned by Disha and Sons, recorded via Credit Note.',
        'Disha and Sons कडून ₹80,000 चा माल परत आला व Credit Note नोंदवली.'
      ),
      entry(
        'ex6-J',
        'J',
        'Purchased Goods From Samir Mart On Credit 8,50,000',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 850000 },
          { dc: 'Cr', ledgerName: 'Samir Mart', tallyGroup: 'Sundry Creditors', amount: 850000 },
        ],
        'Being goods purchased on credit from Samir Mart for ₹8,50,000.',
        'Samir Mart कडून ₹8,50,000 चा माल उधारीवर खरेदी केला.'
      ),
      entry(
        'ex6-K',
        'K',
        'Purchase Return to Samir Mart 70,000',
        'Debit Note',
        [
          { dc: 'Dr', ledgerName: 'Samir Mart', tallyGroup: 'Sundry Creditors', amount: 70000 },
          { dc: 'Cr', ledgerName: 'Purchase Return', tallyGroup: 'Purchase Accounts', amount: 70000 },
        ],
        'Being defective goods worth ₹70,000 returned to Samir Mart against Debit Note.',
        'Samir Mart ला ₹70,000 चा माल परत करून Debit Note नोंदवली.'
      ),
      entry(
        'ex6-L',
        'L',
        'Sold Goods To Rina Beauty Center On Credit 9,30,000',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Rina Beauty Center', tallyGroup: 'Sundry Debtors', amount: 930000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 930000 },
        ],
        'Being goods sold on credit to Rina Beauty Center for ₹9,30,000.',
        'Rina Beauty Center ला ₹9,30,000 चा माल उधारीवर विकला.'
      ),
      entry(
        'ex6-M',
        'M',
        'Sale Return from Rina Beauty Center 65,000',
        'Credit Note',
        [
          { dc: 'Dr', ledgerName: 'Sales Return', tallyGroup: 'Sales Accounts', amount: 65000 },
          { dc: 'Cr', ledgerName: 'Rina Beauty Center', tallyGroup: 'Sundry Debtors', amount: 65000 },
        ],
        'Being goods worth ₹65,000 returned by Rina Beauty Center, Credit Note passed.',
        'Rina Beauty Center कडून ₹65,000 चा माल परत आला व Credit Note नोंदवली.'
      ),
    ],
  },

  // =========================================================================
  // EXAMPLE 7: Dated Transactions & Bill Allocations (17 Transactions)
  // =========================================================================
  {
    id: 'ex-07-dated-bills',
    number: 7,
    title: 'Example 7: Dated Transactions & Bill Allocations',
    shortTitle: 'Dated & Bill Allocations',
    companyHint: 'Arjun',
    focusEn: 'Full chronological October 2010 business cycle using F2 (Change Date), Bill-by-Bill References (New Ref & Agst Ref), Returns, Banking, Loans & Drawings.',
    focusMr: 'F2 (तारीख बदलणे) आणि Bill-by-Bill (New Ref / Agst Ref) वापरून ऑक्टोबर 2010 मधील संपूर्ण व्यवसाय व्यवहार मालिका.',
    entries: [
      entry(
        'ex7-A',
        'A',
        'Arjun (Capital) Started Business with Cash 10,00,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 1000000 },
          { dc: 'Cr', ledgerName: 'Arjun (Capital)', tallyGroup: 'Capital Account', amount: 1000000 },
        ],
        'Being business commenced by Arjun on 1 Oct 2010 with cash capital ₹10,00,000.',
        'अर्जुनने 1 ऑक्टोबर 2010 रोजी ₹10,00,000 रोख भांडवलासह व्यवसाय सुरू केला.',
        { date: '01 Oct 2010' }
      ),
      entry(
        'ex7-B',
        'B',
        'Received Cash as Bank Loan from HDFC Bank 5,00,000',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 500000 },
          { dc: 'Cr', ledgerName: 'HDFC Bank Loan', tallyGroup: 'Loans (Liability)', amount: 500000 },
        ],
        'Being business loan of ₹5,00,000 received in cash from HDFC Bank.',
        'HDFC Bank कडून ₹5,00,000 चे बँक कर्ज रोख स्वरूपात मिळाले.',
        { date: '02 Oct 2010' }
      ),
      entry(
        'ex7-C',
        'C',
        'Opened a Bank Account with Cash in Bank SBT 2,00,000',
        'Contra',
        [
          { dc: 'Dr', ledgerName: 'SBT Bank', tallyGroup: 'Bank Accounts', amount: 200000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 200000 },
        ],
        'Being new SBT Bank account opened by depositing ₹2,00,000 cash.',
        '₹2,00,000 रोख जमा करून SBT Bank मध्ये नवीन खाते उघडले.',
        { date: '02 Oct 2010' }
      ),
      entry(
        'ex7-D',
        'D',
        'Bought Furniture from Furniture Mart 1,00,000',
        'Journal',
        [
          { dc: 'Dr', ledgerName: 'Furniture', tallyGroup: 'Fixed Assets', amount: 100000 },
          { dc: 'Cr', ledgerName: 'Furniture Mart', tallyGroup: 'Sundry Creditors', amount: 100000 },
        ],
        'Being office furniture worth ₹1,00,000 purchased on credit from Furniture Mart.',
        'Furniture Mart कडून ₹1,00,000 चे ऑफिस फर्निचर उधारीवर खरेदी केले.',
        { date: '03 Oct 2010' }
      ),
      entry(
        'ex7-E',
        'E',
        'Paid Printing Charge in Cash 500',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Printing Charges', tallyGroup: 'Indirect Expenses', amount: 500 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 500 },
        ],
        'Being printing charges of ₹500 paid in cash.',
        '₹500 छपाई खर्च (Printing Charges) रोख भरला.',
        { date: '04 Oct 2010' }
      ),
      entry(
        'ex7-F',
        'F',
        'Bought Machinery in Cash 1,20,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Machinery', tallyGroup: 'Fixed Assets', amount: 120000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 120000 },
        ],
        'Being machinery (Fixed Asset) purchased for ₹1,20,000 against cash payment.',
        '₹1,20,000 रोख देऊन मशीनरी (Fixed Asset) खरेदी केली.',
        { date: '04 Oct 2010', voucherNote: 'or Journal' }
      ),
      entry(
        'ex7-G',
        'G',
        'Purchased Goods from Aroma Traders 85,000 (Bill No: 108)',
        'Purchase',
        [
          { dc: 'Dr', ledgerName: 'Purchase A/c', tallyGroup: 'Purchase Accounts', amount: 85000 },
          { dc: 'Cr', ledgerName: 'Aroma Traders', tallyGroup: 'Sundry Creditors', amount: 85000 },
        ],
        'Being goods purchased on credit from Aroma Traders worth ₹85,000 vide Bill No. 108 (New Ref).',
        'Aroma Traders कडून बिल क्र. 108 नुसार ₹85,000 चा माल उधारीवर खरेदी केला (New Ref).',
        { date: '05 Oct 2010', billRef: 'Bill No: 108' }
      ),
      entry(
        'ex7-H',
        'H',
        'Telephone Charge Paid by SBT Cheque 1,800',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Telephone Charges', tallyGroup: 'Indirect Expenses', amount: 1800 },
          { dc: 'Cr', ledgerName: 'SBT Bank', tallyGroup: 'Bank Accounts', amount: 1800 },
        ],
        'Being telephone bill of ₹1,800 paid via SBT Bank cheque.',
        '₹1,800 चे टेलिफोन बिल SBT Bank च्या चेकने भरले.',
        { date: '06 Oct 2010' }
      ),
      entry(
        'ex7-I',
        'I',
        'Purchase Return to Aroma Traders 5,000 (Agst Bill No: 108)',
        'Debit Note',
        [
          { dc: 'Dr', ledgerName: 'Aroma Traders', tallyGroup: 'Sundry Creditors', amount: 5000 },
          { dc: 'Cr', ledgerName: 'Purchase Return', tallyGroup: 'Purchase Accounts', amount: 5000 },
        ],
        'Being goods worth ₹5,000 returned to Aroma Traders against Bill No. 108 (Agst Ref).',
        'बिल क्र. 108 च्या बदल्यात Aroma Traders ला ₹5,000 चा माल परत केला (Debit Note).',
        { date: '08 Oct 2010', billRef: 'Agst Bill No: 108' }
      ),
      entry(
        'ex7-J',
        'J',
        'Cash Paid to Aroma Traders 25,000 (Agst Bill No: 108)',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Aroma Traders', tallyGroup: 'Sundry Creditors', amount: 25000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 25000 },
        ],
        'Being part payment of ₹25,000 paid in cash to Aroma Traders against Bill No. 108.',
        'बिल क्र. 108 च्या बदल्यात Aroma Traders ला ₹25,000 रोख दिले (Agst Ref).',
        { date: '10 Oct 2010', billRef: 'Agst Bill No: 108' }
      ),
      entry(
        'ex7-K',
        'K',
        'Sold Goods to Kishore 40,000 (Bill No: 2)',
        'Sales',
        [
          { dc: 'Dr', ledgerName: 'Kishore', tallyGroup: 'Sundry Debtors', amount: 40000 },
          { dc: 'Cr', ledgerName: 'Sales A/c', tallyGroup: 'Sales Accounts', amount: 40000 },
        ],
        'Being goods sold on credit to Kishore for ₹40,000 vide Bill No. 2 (New Ref).',
        'किशोरला बिल क्र. 2 नुसार ₹40,000 चा माल उधारीवर विकला (New Ref).',
        { date: '11 Oct 2010', billRef: 'Bill No: 2' }
      ),
      entry(
        'ex7-L',
        'L',
        'Cash Received from Kishore 25,000 (Agst Bill No: 2)',
        'Receipt',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 25000 },
          { dc: 'Cr', ledgerName: 'Kishore', tallyGroup: 'Sundry Debtors', amount: 25000 },
        ],
        'Being cash ₹25,000 received from Kishore against Bill No. 2 (Agst Ref).',
        'बिल क्र. 2 पोटी किशोरकडून ₹25,000 रोख मिळाले (Agst Ref).',
        { date: '12 Oct 2010', billRef: 'Agst Bill No: 2' }
      ),
      entry(
        'ex7-M',
        'M',
        'Sale Returned from Kishore 5,000 (Agst Bill No: 2)',
        'Credit Note',
        [
          { dc: 'Dr', ledgerName: 'Sales Return', tallyGroup: 'Sales Accounts', amount: 5000 },
          { dc: 'Cr', ledgerName: 'Kishore', tallyGroup: 'Sundry Debtors', amount: 5000 },
        ],
        'Being goods worth ₹5,000 returned by Kishore against Bill No. 2, Credit Note issued.',
        'बिल क्र. 2 मधील ₹5,000 चा माल किशोरने परत केला व Credit Note दिली.',
        { date: '13 Oct 2010', billRef: 'Agst Bill No: 2' }
      ),
      entry(
        'ex7-N',
        'N',
        'Cash Withdrawn from SBT Bank 10,000',
        'Contra',
        [
          { dc: 'Dr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 10000 },
          { dc: 'Cr', ledgerName: 'SBT Bank', tallyGroup: 'Bank Accounts', amount: 10000 },
        ],
        'Being cash ₹10,000 withdrawn from SBT Bank for office cash needs.',
        'ऑफिसच्या वापरासाठी SBT Bank मधून ₹10,000 रोख काढले.',
        { date: '15 Oct 2010' }
      ),
      entry(
        'ex7-O',
        'O',
        'Paid Cash as Loan Repayment to HDFC 1,00,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'HDFC Bank Loan', tallyGroup: 'Loans (Liability)', amount: 100000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 100000 },
        ],
        'Being part loan repayment of ₹1,00,000 paid in cash to HDFC Bank.',
        'HDFC Bank कर्जाची ₹1,00,000 परतफेड रोख रकमेने केली.',
        { date: '16 Oct 2010' }
      ),
      entry(
        'ex7-P',
        'P',
        'Cheque of Bank SBT Issued to Furniture Mart 50,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Furniture Mart', tallyGroup: 'Sundry Creditors', amount: 50000 },
          { dc: 'Cr', ledgerName: 'SBT Bank', tallyGroup: 'Bank Accounts', amount: 50000 },
        ],
        'Being part payment of ₹50,000 made to Furniture Mart by issuing SBT Bank cheque.',
        'Furniture Mart ला SBT Bank चा ₹50,000 चा चेक दिला.',
        { date: '17 Oct 2010' }
      ),
      entry(
        'ex7-Q',
        'Q',
        'Cash Withdrawn from SBT Bank for Personal Use (Drawing) 5,000',
        'Payment',
        [
          { dc: 'Dr', ledgerName: 'Drawings A/c', tallyGroup: 'Capital Account', amount: 5000 },
          { dc: 'Cr', ledgerName: 'Cash', tallyGroup: 'Cash-in-Hand', amount: 5000 },
        ],
        'Being ₹5,000 withdrawn by proprietor for personal use (Drawings).',
        'मालकाने वैयक्तिक वापरासाठी ₹5,000 काढले (Drawings).',
        { date: '25 Oct 2010' }
      ),
    ],
  },
];
