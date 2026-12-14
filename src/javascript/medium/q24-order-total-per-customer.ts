/**
 * Q24 (Medium, javascript): Total order amount per customer: [{cust:"X", amt:100}, {cust:"X", amt:50}] -> {X:150}.
 *
 * Run: npx vitest run src/javascript/medium/q24-order-total-per-customer.test.ts
 */
export interface Order {
  cust: string;
  amt: number;
}

export function totalByCustomer(orders: Order[]): Record<string, number> {
  throw new Error("Not implemented");
}
