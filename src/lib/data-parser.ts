import Papa from 'papaparse';
import * as XLSX from 'xlsx';

export interface SalesData {
  date: string;
  category: string;
  amount: number;
  description: string;
  type: 'income' | 'expense';
}

export async function parseFile(file: File): Promise<SalesData[]> {
  const extension = file.name.split('.').pop()?.toLowerCase();

  if (extension === 'csv') {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        complete: (results) => {
          try {
            const data = results.data as any[];
            resolve(validateAndFormatData(data));
          } catch (err) {
            reject(err);
          }
        },
        error: (error) => reject(error),
      });
    });
  } else if (extension === 'xlsx' || extension === 'xls') {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);
          resolve(validateAndFormatData(jsonData));
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = (err) => reject(err);
      reader.readAsArrayBuffer(file);
    });
  } else {
    throw new Error('Unsupported file format. Please upload a CSV or Excel file.');
  }
}

function validateAndFormatData(data: any[]): SalesData[] {
  if (!data || data.length === 0) {
    throw new Error('The file appears to be empty.');
  }

  // Normalize keys to lowercase for case-insensitive matching
  const normalizedData = data.map(row => {
    const normalizedRow: any = {};
    Object.keys(row).forEach(key => {
      normalizedRow[key.toLowerCase().trim()] = row[key];
    });
    return normalizedRow;
  });

  // Check for required columns in the first row
  const firstRow = normalizedData[0];
  const requiredFields = ['date', 'amount', 'category', 'type'];
  const missingFields = requiredFields.filter(field => !(field in firstRow));

  if (missingFields.length > 0) {
    throw new Error(`Missing required columns: ${missingFields.join(', ')}. Please ensure your file has these headers (case-insensitive).`);
  }

  const validatedData = normalizedData
    .filter((row) => row.date !== undefined && row.amount !== undefined)
    .map((row, index) => {
      const amount = Number(row.amount);
      if (isNaN(amount)) {
        throw new Error(`Invalid amount at row ${index + 1}: "${row.amount}" is not a number.`);
      }

      const type = String(row.type).toLowerCase();
      if (type !== 'income' && type !== 'expense') {
        throw new Error(`Invalid type at row ${index + 1}: "${row.type}". Must be "income" or "expense".`);
      }

      return {
        date: String(row.date),
        category: String(row.category || 'Uncategorized'),
        amount: amount,
        description: String(row.description || ''),
        type: type as 'income' | 'expense',
      };
    });

  if (validatedData.length === 0) {
    throw new Error('No valid data rows found in the file.');
  }

  return validatedData;
}

export function truncateDataForAI(data: SalesData[], maxRows = 100) {
  if (data.length <= maxRows) return data;
  return data.slice(0, maxRows);
}

export const SAMPLE_DATASETS = {
  coffee_shop: {
    name: "Urban Brew Coffee Shop",
    description: "Daily sales and expenses for a local cafe.",
    data: [
      { date: '2024-01-01', category: 'Coffee', amount: 450, description: 'Morning Rush', type: 'income' },
      { date: '2024-01-02', category: 'Pastry', amount: 200, description: 'Croissant Sales', type: 'income' },
      { date: '2024-01-03', category: 'Rent', amount: 1200, description: 'Monthly Rent', type: 'expense' },
      { date: '2024-01-04', category: 'Coffee', amount: 500, description: 'Afternoon Rush', type: 'income' },
      { date: '2024-01-05', category: 'Supplies', amount: 300, description: 'Milk & Beans', type: 'expense' },
    ] as SalesData[]
  },
  tech_startup: {
    name: "CloudScale SaaS",
    description: "Subscription revenue and infrastructure costs.",
    data: [
      { date: '2024-01-01', category: 'Subscription', amount: 5000, description: 'Enterprise Plan', type: 'income' },
      { date: '2024-01-02', category: 'AWS', amount: 800, description: 'Cloud Infrastructure', type: 'expense' },
      { date: '2024-01-05', category: 'Subscription', amount: 1200, description: 'Pro Plan Renewals', type: 'income' },
      { date: '2024-01-10', category: 'Marketing', amount: 1500, description: 'Google Ads', type: 'expense' },
      { date: '2024-01-15', category: 'Subscription', amount: 3000, description: 'New Customer Onboarding', type: 'income' },
    ] as SalesData[]
  },
  retail_store: {
    name: "EcoStyle Boutique",
    description: "Inventory sales and wholesale purchases.",
    data: [
      { date: '2024-01-01', category: 'Apparel', amount: 850, description: 'Organic Cotton Tees', type: 'income' },
      { date: '2024-01-03', category: 'Inventory', amount: 2000, description: 'Spring Collection Stock', type: 'expense' },
      { date: '2024-01-05', category: 'Accessories', amount: 400, description: 'Recycled Jewelry', type: 'income' },
      { date: '2024-01-07', category: 'Shipping', amount: 150, description: 'Customer Deliveries', type: 'expense' },
      { date: '2024-01-10', category: 'Apparel', amount: 1200, description: 'Weekend Sale', type: 'income' },
    ] as SalesData[]
  }
};

export const SAMPLE_DATA = SAMPLE_DATASETS.coffee_shop.data;

export function downloadSampleCSV(datasetKey: keyof typeof SAMPLE_DATASETS = 'coffee_shop') {
  const csv = Papa.unparse(SAMPLE_DATASETS[datasetKey].data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${datasetKey}_sample_data.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
