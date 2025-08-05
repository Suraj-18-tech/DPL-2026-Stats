import type { Material, Transaction, Invoice } from './types';

export const materials: Material[] = [
  { id: 'M001', name: 'Cement', stock: 120, threshold: 50, unit: 'bags' },
  { id: 'M002', name: 'Sand', stock: 85, threshold: 40, unit: 'tonnes' },
  { id: 'M003', name: 'Gravel', stock: 70, threshold: 40, unit: 'tonnes' },
  { id: 'M004', name: 'Steel Rebar', stock: 25, threshold: 20, unit: 'tonnes' },
  { id: 'M005', name: 'Bricks', stock: 15000, threshold: 10000, unit: 'units' },
  { id: 'M006', name: 'Plywood', stock: 90, threshold: 50, unit: 'sheets' },
  { id: 'M007', name: 'PVC Pipes', stock: 35, threshold: 50, unit: 'meters' },
  { id: 'M008', name: 'Copper Wiring', stock: 45, threshold: 30, unit: 'coils' },
  { id: 'M009', name: 'Paint', stock: 60, threshold: 25, unit: 'liters' },
  { id: 'M010', name: 'Glass Panes', stock: 15, threshold: 20, unit: 'units' },
];

export const transactions: Transaction[] = [
  { id: 'T001', materialName: 'Cement', type: 'inflow', quantity: 100, date: '2024-07-20' },
  { id: 'T002', materialName: 'Bricks', type: 'outflow', quantity: 5000, date: '2024-07-19' },
  { id: 'T003', materialName: 'Steel Rebar', type: 'outflow', quantity: 5, date: '2024-07-19' },
  { id: 'T004', materialName: 'Sand', type: 'inflow', quantity: 50, date: '2024-07-18' },
  { id: 'T005', materialName: 'Paint', type: 'outflow', quantity: 20, date: '2024-07-17' },
  { id: 'T006', materialName: 'Gravel', type: 'inflow', quantity: 30, date: '2024-07-17' },
  { id: 'T007', materialName: 'Cement', type: 'outflow', quantity: 80, date: '2024-07-16' },
];

export const invoices: Invoice[] = [
  { id: 'INV-001', vendor: 'BuildMat Corp', date: '2024-07-20', amount: 4500.00, status: 'Paid' },
  { id: 'INV-002', vendor: 'RockSolid Supplies', date: '2024-07-18', amount: 2200.50, status: 'Paid' },
  { id: 'INV-003', vendor: 'City Steel Inc.', date: '2024-07-15', amount: 12500.00, status: 'Pending' },
  { id: 'INV-004', vendor: 'Quality Woods Co.', date: '2024-07-14', amount: 3200.75, status: 'Paid' },
  { id: 'INV-005', vendor: 'PipeMasters', date: '2024-07-12', amount: 850.00, status: 'Overdue' },
  { id: 'INV-006', vendor: 'General Materials', date: '2024-07-11', amount: 6100.00, status: 'Paid' },
  { id: 'INV-007', vendor: 'RockSolid Supplies', date: '2024-07-09', amount: 1800.00, status: 'Pending' },
];
