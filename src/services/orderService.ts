import { env } from '../config/env';
import { demoStorage } from '../data/demoStorage';
import type { CreateOrderDTO, Order, OrderItem } from '../types/jewellery';
import { apiClient } from './apiClient';

export const orderService = {
  async createOrder(dto: CreateOrderDTO): Promise<Order> {
    if (!env.demoMode) {
      return apiClient.post<Order>('/orders', dto);
    }

    const products = demoStorage.getProducts();
    const items: OrderItem[] = dto.items.map((item, idx) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) {
        throw new Error(`Product ${item.productId} not found`);
      }
      const primaryImg =
        product.images.find((img) => img.isPrimary)?.url ||
        product.images[0]?.url ||
        '';
      return {
        id: `ord-item-${Date.now()}-${idx + 1}`,
        productId: product.id,
        sku: product.sku,
        title: product.title,
        priceLkr: product.priceLkr,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        engravingNote: item.engravingNote,
        imageUrl: primaryImg,
      };
    });

    const subtotalLkr = items.reduce(
      (sum, item) => sum + item.priceLkr * item.quantity,
      0
    );
    // Complimentary insured shipping on orders >= LKR 150,000
    const shippingFeeLkr = subtotalLkr >= 150000 ? 0 : 2500;
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();

    const order: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: `SPU-${year}-${randomCode}`,
      status: 'CONFIRMED',
      paymentMethod: dto.paymentMethod,
      shippingAddress: dto.shippingAddress,
      items,
      subtotalLkr,
      shippingFeeLkr,
      giftWrapping: dto.giftWrapping,
      giftMessage: dto.giftMessage,
      totalLkr: subtotalLkr + shippingFeeLkr,
      createdAt: new Date().toISOString(),
    };

    const existingOrders = demoStorage.getOrders();
    demoStorage.saveOrders([order, ...existingOrders]);

    return order;
  },

  async getOrders(): Promise<Order[]> {
    if (!env.demoMode) {
      return apiClient.get<Order[]>('/orders');
    }
    return demoStorage.getOrders();
  },
};
