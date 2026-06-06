import { PrismaClient, OrderStatus, PaymentStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.customer.deleteMany();

  const customers = await Promise.all([
    prisma.customer.create({ data: { name: "Alicia Morgan", email: "alicia@example.com", phone: "+1 555 0101", segment: "VIP" } }),
    prisma.customer.create({ data: { name: "Jason Kim", email: "jason@example.com", phone: "+1 555 0102", segment: "Retail" } }),
    prisma.customer.create({ data: { name: "Nadia Putri", email: "nadia@example.com", phone: "+62 812 0000 1234", segment: "Wholesale" } })
  ]);

  const products = await Promise.all([
    prisma.product.create({ data: { name: "Everyday Tote Bag", sku: "BAG-TOTE-001", price: 48.00, stock: 34, category: "Bags" } }),
    prisma.product.create({ data: { name: "Minimal Desk Lamp", sku: "HOME-LAMP-002", price: 72.50, stock: 11, category: "Home" } }),
    prisma.product.create({ data: { name: "Wellness Planner", sku: "BOOK-PLAN-003", price: 24.99, stock: 89, category: "Stationery" } }),
    prisma.product.create({ data: { name: "Travel Organizer", sku: "TRV-ORG-004", price: 35.00, stock: 6, category: "Travel" } })
  ]);

  await prisma.order.create({
    data: {
      orderNumber: "CT-1001",
      status: OrderStatus.SHIPPED,
      paymentStatus: PaymentStatus.PAID,
      customerId: customers[0].id,
      subtotal: 120.50,
      shippingFee: 8.00,
      total: 128.50,
      items: {
        create: [
          { productId: products[0].id, quantity: 1, unitPrice: 48.00 },
          { productId: products[1].id, quantity: 1, unitPrice: 72.50 }
        ]
      }
    }
  });

  await prisma.order.create({
    data: {
      orderNumber: "CT-1002",
      status: OrderStatus.FULFILLING,
      paymentStatus: PaymentStatus.PAID,
      customerId: customers[1].id,
      subtotal: 74.98,
      shippingFee: 5.00,
      total: 79.98,
      items: {
        create: [
          { productId: products[2].id, quantity: 3, unitPrice: 24.99 }
        ]
      }
    }
  });

  await prisma.order.create({
    data: {
      orderNumber: "CT-1003",
      status: OrderStatus.PENDING,
      paymentStatus: PaymentStatus.UNPAID,
      customerId: customers[2].id,
      subtotal: 175.00,
      shippingFee: 0,
      total: 175.00,
      items: {
        create: [
          { productId: products[3].id, quantity: 5, unitPrice: 35.00 }
        ]
      }
    }
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
