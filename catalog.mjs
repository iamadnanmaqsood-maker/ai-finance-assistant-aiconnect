
// Sample financial data for the AI Finance Assistant.
// All records are fictional and for demonstration only.

export const FINANCE_DATA = {
  invoices: [
    { id: 'INV-001', customer: 'ABC Traders', amount: 85000, paid: 0, status: 'Overdue', dueDate: '2026-12-10' },
    { id: 'INV-002', customer: 'Global Supplies', amount: 120000, paid: 50000, status: 'Partially Paid', dueDate: '2026-12-30' },
    { id: 'INV-003', customer: 'City Stores', amount: 65000, paid: 65000, status: 'Paid', dueDate: '2026-12-20' }
  ],

  vendors: [
    { id: 'VEN-001', vendor: 'Alpha Packaging', amount: 45000, status: 'Pending' },
    { id: 'VEN-002', vendor: 'Prime Logistics', amount: 30000, status: 'Paid' },
    { id: 'VEN-003', vendor: 'Office Solutions', amount: 25000, status: 'Pending' }
  ],

  expenses: [
    { category: 'Salaries', month: 'December', amount: 180000 },
    { category: 'Rent', month: 'December', amount: 45000 },
    { category: 'Utilities', month: 'December', amount: 22000 },
    { category: 'Marketing', month: 'December', amount: 35000 }
  ],

  budget: [
    { category: 'Salaries', budget: 200000, actual: 180000 },
    { category: 'Rent', budget: 45000, actual: 45000 },
    { category: 'Utilities', budget: 25000, actual: 22000 },
    { category: 'Marketing', budget: 30000, actual: 35000 }
  ]
};

export const GET_FINANCE_DATA = 'get_finance_data';

export const FINANCE_TOOLS = [
  {
    name: GET_FINANCE_DATA,
    description: 'Retrieve sample financial information. Use reportType to select invoices, vendor payments, monthly expenses, or budget versus actuals.',
    inputSchema: {
      type: 'object',
      properties: {
        reportType: {
          type: 'string',
          enum: ['invoices', 'vendors', 'expenses', 'budget'],
          description: 'The type of financial report requested.'
        }
      },
      required: ['reportType']
    },
    annotations: { readOnlyHint: true }
  }
];

export function getFinanceData(args) {
  const reportType = args?.reportType;

  if (!Object.prototype.hasOwnProperty.call(FINANCE_DATA, reportType)) {
    return {
      error: 'Please select invoices, vendors, expenses, or budget.'
    };
  }

  return {
    reportType,
    records: FINANCE_DATA[reportType]
  };
}
