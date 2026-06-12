export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategory {
  name: string;
  items: FAQItem[];
}

export const faqData: FAQCategory[] = [
  {
    name: 'Shipping',
    items: [
      {
        question: 'What shipping options do you offer?',
        answer: 'We offer complimentary Standard Shipping on all orders over $500, which takes 5-7 business days. Express Shipping (2-3 business days) is available for $25. Next Day Delivery is available for select locations at $45.',
      },
      {
        question: 'Do you ship internationally?',
        answer: 'Yes, we ship to over 100 countries worldwide. International shipping rates and delivery times vary by location. Customs duties and taxes may apply and are the responsibility of the recipient.',
      },
      {
        question: 'How can I track my order?',
        answer: 'Once your order ships, you will receive an email with a tracking number. You can also track your order in your account under the Orders section.',
      },
    ],
  },
  {
    name: 'Returns',
    items: [
      {
        question: 'What is your return policy?',
        answer: 'We accept returns within 30 days of delivery. Items must be in original condition with all tags attached. Sale items can be returned within 14 days for store credit only.',
      },
      {
        question: 'How do I initiate a return?',
        answer: 'Log into your account, go to Orders, and select the item you wish to return. Follow the instructions to generate a prepaid return label. For orders without an account, contact our Customer Care team.',
      },
      {
        question: 'When will I receive my refund?',
        answer: 'Refunds are processed within 5-7 business days of receiving your return. Depending on your payment method, it may take an additional 3-5 business days to appear on your statement.',
      },
    ],
  },
  {
    name: 'Sizing',
    items: [
      {
        question: 'How do I find my size?',
        answer: 'Each product page includes a size guide specific to that item. For general measurements, visit our Size Guide page. If you are between sizes, we recommend sizing up for a more comfortable fit.',
      },
      {
        question: 'Do your items run true to size?',
        answer: 'Our pieces are designed to run true to size. However, some items may have a specific fit note on the product page. Tailored pieces like blazers may have a closer fit; size up for a more relaxed silhouette.',
      },
    ],
  },
  {
    name: 'Care',
    items: [
      {
        question: 'How should I care for my cashmere pieces?',
        answer: 'Cashmere should be hand washed in cold water with a gentle detergent or dry cleaned. Lay flat to dry and store folded, never hung. Use a cashmere comb to remove any pilling.',
      },
      {
        question: 'How do I care for silk items?',
        answer: 'Silk should be dry cleaned or hand washed in cold water. Do not wring or twist. Iron on the lowest setting while slightly damp, or steam to remove wrinkles.',
      },
      {
        question: 'How should I store leather goods?',
        answer: 'Store leather items in a cool, dry place away from direct sunlight. Use the provided dust bag for handbags. Condition leather periodically with a quality leather conditioner.',
      },
    ],
  },
  {
    name: 'Ordering',
    items: [
      {
        question: 'Can I modify or cancel my order?',
        answer: 'Orders can be modified or cancelled within 1 hour of placement. After this window, we begin processing and cannot guarantee changes. Contact Customer Care immediately for assistance.',
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, and Klarna. All transactions are securely encrypted.',
      },
      {
        question: 'Will I be charged duties on international orders?',
        answer: 'Orders shipped outside the EU may be subject to customs duties and taxes. These charges are determined by your local customs authority and are the responsibility of the recipient.',
      },
    ],
  },
];
