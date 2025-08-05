export type Material = {
  id: string;
  name: string;
  stock: number;
  threshold: number;
  unit: string;
};

export type Transaction = {
  id: string;
  materialName: string;
  type: 'inflow' | 'outflow';
  quantity: number;
  date: string;
};

export type Invoice = {
  id: string;
  vendor: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
};
