import { BUSINESS_CONFIG } from '../config/businessInfo';

export interface WhatsAppEnquiryParams {
  productName?: string;
  category?: string;
  orderType?: string;
  quantity?: string;
  deliveryLocation?: string;
  requiredDate?: string;
  customerName?: string;
  additionalMessage?: string;
}

/**
 * Creates an official WhatsApp click-to-chat URL using https://wa.me/<number>?text=<encoded_text>
 */
export function createWhatsAppUrl(message?: string): string {
  const baseUrl = `https://wa.me/${BUSINESS_CONFIG.whatsapp.number}`;
  if (!message || message.trim() === '') {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message.trim())}`;
}

/**
 * Opens WhatsApp in a new tab/window safely
 */
export function openWhatsApp(message?: string): void {
  const url = createWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}

/**
 * Generates structured product-specific WhatsApp enquiry message
 */
export function generateProductWhatsAppMessage(params: {
  productName: string;
  category?: string;
  variety?: string;
  minOrder?: string;
}): string {
  const lines: string[] = [
    `Hello ${BUSINESS_CONFIG.companyName},`,
    '',
    `I am interested in ordering: *${params.productName}*`,
  ];

  if (params.category) {
    lines.push(`Category: ${params.category}`);
  }
  if (params.variety) {
    lines.push(`Variety / Cut: ${params.variety}`);
  }
  if (params.minOrder) {
    lines.push(`Standard Unit: ${params.minOrder}`);
  }

  lines.push('');
  lines.push('Please share the current wholesale price, bulk availability, and delivery schedule for Chennai / Bengaluru.');
  lines.push('');
  lines.push('Thank you!');

  return lines.join('\n');
}

/**
 * Generates full contact form WhatsApp message matching the required format
 */
export function generateContactFormWhatsAppMessage(data: WhatsAppEnquiryParams): string {
  const lines: string[] = [
    `Hello ${BUSINESS_CONFIG.companyName}, I would like to place an order enquiry.`,
    '',
    `*Customer Name:* ${data.customerName || 'Direct Customer'}`,
    `*Product Category:* ${data.category || 'Fresh Bananas & Leaves'}`,
  ];

  if (data.productName) {
    lines.push(`*Product:* ${data.productName}`);
  }
  if (data.orderType) {
    lines.push(`*Order Type:* ${data.orderType}`);
  }
  if (data.quantity) {
    lines.push(`*Quantity:* ${data.quantity}`);
  }
  if (data.deliveryLocation) {
    lines.push(`*Delivery Location:* ${data.deliveryLocation}`);
  }
  if (data.requiredDate) {
    lines.push(`*Required Date:* ${data.requiredDate}`);
  }
  if (data.additionalMessage && data.additionalMessage.trim() !== '') {
    lines.push(`*Additional Notes:* ${data.additionalMessage.trim()}`);
  }

  lines.push('');
  lines.push('Please share the availability, lowest wholesale quotation, and delivery confirmation.');

  return lines.join('\n');
}

/**
 * General greeting WhatsApp message
 */
export function generateGeneralGreetingWhatsAppMessage(): string {
  return `Hello ${BUSINESS_CONFIG.companyName}, I would like to enquire about your wholesale supply of Fresh Bananas and Banana Leaves.`;
}

/**
 * Creates telephone URL for primary direct dialing
 */
export function createTelUrl(): string {
  return `tel:${BUSINESS_CONFIG.phone.primary.tel}`;
}

/**
 * Creates telephone URL for secondary direct dialing
 */
export function createSecondaryTelUrl(): string {
  return `tel:${BUSINESS_CONFIG.phone.secondary.tel}`;
}

/**
 * Trigger primary phone call
 */
export function callBusinessPhone(): void {
  window.location.href = createTelUrl();
}

/**
 * Trigger secondary phone call
 */
export function callBusinessSecondaryPhone(): void {
  window.location.href = createSecondaryTelUrl();
}

/**
 * Creates properly encoded mailto: URL
 */
export function createMailtoUrl(subject: string, body: string): string {
  const email = BUSINESS_CONFIG.email.address;
  const encodedSubject = encodeURIComponent(subject.trim());
  const encodedBody = encodeURIComponent(body.trim());
  return `mailto:${email}?subject=${encodedSubject}&body=${encodedBody}`;
}

/**
 * Generates Email from Contact Form
 */
export function generateContactFormMailtoUrl(data: WhatsAppEnquiryParams & { email?: string; phone?: string }): string {
  const subject = `Wholesale Enquiry: ${data.productName || data.category || 'Bananas & Leaves'} - ${data.customerName || 'Customer'}`;
  
  const bodyLines: string[] = [
    `Dear ${BUSINESS_CONFIG.companyName} Team,`,
    '',
    'I would like to submit an enquiry for bulk supply with the following specifications:',
    '',
    `Name: ${data.customerName || 'Not specified'}`,
    `Contact Phone: ${data.phone || 'Not specified'}`,
    `Email: ${data.email || 'Not specified'}`,
    `Product Category: ${data.category || 'Fresh Bananas / Banana Leaves'}`,
    `Specific Product: ${data.productName || 'General Wholesale Enquiry'}`,
    `Order Type: ${data.orderType || 'Standard Order'}`,
    `Quantity Required: ${data.quantity || 'To be discussed'}`,
    `Delivery Destination: ${data.deliveryLocation || 'Chennai / Bengaluru'}`,
    `Required Date of Delivery: ${data.requiredDate || 'Immediate / Upcoming'}`,
  ];

  if (data.additionalMessage && data.additionalMessage.trim() !== '') {
    bodyLines.push('');
    bodyLines.push(`Additional Requirements / Notes:`);
    bodyLines.push(data.additionalMessage.trim());
  }

  bodyLines.push('');
  bodyLines.push('Please reply with availability and best wholesale pricing.');
  bodyLines.push('');
  bodyLines.push('Best regards,');
  bodyLines.push(`${data.customerName || 'Customer'}`);

  return createMailtoUrl(subject, bodyLines.join('\n'));
}
