import { env } from '../config/env';
import type {
  ContactInquiry,
  CreateContactInquiryDTO,
} from '../types/jewellery';
import { apiClient } from './apiClient';

const CONTACT_STORAGE_KEY = 'sapuu_demo_contact_inquiries_v1';

function readInquiries(): ContactInquiry[] {
  try {
    const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ContactInquiry[]) : [];
  } catch {
    return [];
  }
}

function saveInquiries(inquiries: ContactInquiry[]): void {
  try {
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(inquiries));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export const contactService = {
  async submitInquiry(
    dto: CreateContactInquiryDTO
  ): Promise<ContactInquiry> {
    if (!env.demoMode) {
      return apiClient.post<ContactInquiry>('/contact', dto);
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const year = new Date().getFullYear();
    const inquiry: ContactInquiry = {
      ...dto,
      id: `inq-${Date.now()}`,
      referenceNumber: `INQ-${year}-${randomCode}`,
      status: 'NEW',
      createdAt: new Date().toISOString(),
    };

    const existing = readInquiries();
    saveInquiries([inquiry, ...existing]);
    return inquiry;
  },
};
