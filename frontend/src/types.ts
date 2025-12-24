export interface Customer {
  id?: string
  name: string
  email: string
  phone?: string
  address?: string
  created_at?: string
  updated_at?: string
}

export interface OrderItem {
  id?: string
  product_name: string
  quantity: number
  unit_price: number
  line_total?: number
}

export interface Order {
  id?: string
  customer_id: string
  items: OrderItem[]
  subtotal?: number
  tax?: number
  total?: number
  status?: string
}

export interface Invoice {
  id?: string
  order_id: string
  invoice_number?: string
  amount_due?: number
  status?: string
}
