import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().min(2, "Customer name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  segment: z.string().default("Retail")
});

export const productSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  sku: z.string().min(3, "SKU is required"),
  price: z.coerce.number().min(0),
  stock: z.coerce.number().int().min(0),
  category: z.string().min(2),
  imageUrl: z.string().optional()
});

export const orderSchema = z.object({
  orderNumber: z.string().min(3),
  status: z.enum(["PENDING", "PAID", "FULFILLING", "SHIPPED", "CANCELLED"]).default("PENDING"),
  paymentStatus: z.enum(["UNPAID", "PAID", "REFUNDED"]).default("UNPAID"),
  customerId: z.string().min(1),
  subtotal: z.coerce.number().min(0),
  shippingFee: z.coerce.number().min(0).default(0),
  total: z.coerce.number().min(0)
});
