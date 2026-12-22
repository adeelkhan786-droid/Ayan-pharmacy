import { type CartItem, STORE_INFO } from '../types';

export function formatPkr(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `PKR ${safe.toLocaleString('en-PK', { maximumFractionDigits: 2 })}`;
}

export function buildOrderSummaryText(items: CartItem[]): string {
  return items
    .map(
      (item) =>
        `${item.medicine.name}${item.medicine.country ? ` (${item.medicine.country})` : ''}\nQuantity: ${item.quantity}\nPrice: ${formatPkr(
          item.medicine.pricePkr * item.quantity
        )} (${formatPkr(item.medicine.pricePkr)} each)`
    )
    .join('\n\n');
}

export function buildWhatsAppOrderMessage(params: {
  customerName: string;
  phone: string;
  address: string;
  items: CartItem[];
  totalAmount: number;
}): string {
  const itemsBlock =
    params.items.length > 0
      ? params.items
          .map(
            (item) =>
              `${item.medicine.name}${item.medicine.country ? ` (${item.medicine.country})` : ''}\nQuantity: ${item.quantity}\nPrice: ${formatPkr(
                item.medicine.pricePkr * item.quantity
              )}`
          )
          .join('\n\n')
      : 'Custom medicine inquiry (please share availability & price)';

  return [
    'Assalam-o-Alaikum!',
    '',
    'I want to place an order from AYAN MEDICAL STORE.',
    '',
    `Customer Name: ${params.customerName.trim()}`,
    `Phone Number: ${params.phone.trim()}`,
    `Delivery Address: ${params.address.trim()}`,
    '',
    'ORDER DETAILS:',
    itemsBlock,
    '',
    `Total Amount: ${formatPkr(params.totalAmount)}`,
    '',
    'Please confirm my order.',
    '',
    'Thank you!',
    'AYAN MEDICAL STORE',
  ].join('\n');
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildDirectWhatsAppInquiryUrl(medicineQuery?: string): string {
  const msg = medicineQuery
    ? [
        'Assalam-o-Alaikum!',
        '',
        'I want to inquire / place an order from AYAN MEDICAL STORE.',
        '',
        `Medicine / Product: ${medicineQuery}`,
        '',
        'Please share availability and price.',
        '',
        'Thank you!',
        'AYAN MEDICAL STORE',
      ].join('\n')
    : [
        'Assalam-o-Alaikum!',
        '',
        'I would like to order medicines from AYAN MEDICAL STORE.',
        'Please guide me on availability and delivery.',
        '',
        'Thank you!',
        'AYAN MEDICAL STORE',
      ].join('\n');

  return buildWhatsAppOrderUrl(msg);
}

export function formatFirestoreDate(value: unknown): string {
  if (!value) return 'Just now';
  if (typeof value === 'object' && value !== null && 'toDate' in value) {
    const fn = (value as { toDate?: () => Date }).toDate;
    if (typeof fn === 'function') {
      return fn().toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
  }
  return 'Recent';
}
