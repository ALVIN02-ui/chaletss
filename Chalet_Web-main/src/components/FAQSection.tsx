import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const faqs = [
  {
    id: 1,
    question: 'What is included in the self-catering accommodation?',
    answer: 'All our chalets are fully equipped with kitchen facilities, cookware, cutlery, and basic amenities. You can prepare your own meals during your stay.',
  },
  {
    id: 2,
    question: 'What are the check-in and check-out times?',
    answer: 'Check-in is from 2:00 PM and check-out is by 11:00 AM. Early check-in or late check-out may be available upon request and subject to availability.',
  },
  {
    id: 3,
    question: 'What is your cancellation policy?',
    answer: 'Cancellations made 48 hours before check-in receive a full refund minus processing fees. Cancellations within 48 hours are subject to a 50% charge.',
  },
  {
    id: 4,
    question: 'Are pets allowed?',
    answer: 'Pets are not permitted in our chalets to ensure the comfort and safety of all guests and to maintain our high cleanliness standards.',
  },
  {
    id: 5,
    question: 'Is there parking available?',
    answer: 'Yes, complimentary parking is available for all guests. Each chalet has designated parking spaces.',
  },
  {
    id: 6,
    question: 'What amenities are available on the property?',
    answer: 'Our property features a golf course, restaurant, spa services, swimming pool, and various recreational activities. Wi-Fi is complimentary throughout the property.',
  },
  {
    id: 7,
    question: 'Can I make changes to my reservation?',
    answer: 'Changes to reservations are subject to availability and may incur additional charges. Please contact us at least 24 hours before your check-in date.',
  },
  {
    id: 8,
    question: 'What payment methods do you accept?',
    answer: 'We accept major credit cards, mobile money (M-Pesa), bank transfers, and cash payments. We also accept USD payments for international guests with daily updated exchange rates.',
  },
  {
    id: 9,
    question: 'What is the refundable deposit policy?',
    answer: 'A 10% refundable deposit is required for all bookings. This deposit will be returned within 7 days after check-out, subject to property inspection for any damages.',
  },
  {
    id: 10,
    question: 'Do you offer different types of accommodation?',
    answer: 'Yes, we offer both chalets and duplexes with various views including Golf Course View, Lake Naivasha View, Aberdare View, and Garden View.',
  },
  {
    id: 11,
    question: 'Can I request specific room preferences?',
    answer: 'Yes, during booking you can specify preferences such as floor level, bed type, quiet areas, or proximity to amenities. We will do our best to accommodate your requests subject to availability.',
  },
  {
    id: 12,
    question: 'Is the website available in multiple languages?',
    answer: 'Yes, our website supports multiple languages including English, French, German, Chinese, and Spanish to better serve our international guests.',
  },
];

const FAQSection = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <p className="text-lg text-gray-600">
          Find answers to common questions about your stay at Great Rift Valley Lodge.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <Card key={faq.id} className="overflow-hidden">
            <CardHeader
              className="cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => toggleItem(faq.id)}
            >
              <CardTitle className="flex justify-between items-center text-lg">
                <span>{faq.question}</span>
                {openItems.includes(faq.id) ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </CardTitle>
            </CardHeader>
            {openItems.includes(faq.id) && (
              <CardContent className="pt-0">
                <p className="text-gray-600">{faq.answer}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      <div className="text-center mt-12">
        <p className="text-gray-600 mb-4">Still have questions?</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => window.open('tel:+254711019900')}
            className="bg-[#27534c] text-white px-6 py-3 rounded-lg hover:bg-[#1c3d38] transition-colors"
          >
            Call Us: +254 711 019 900
          </button>
          <button
            onClick={() => window.open('mailto:info@riftvalley-resort.co.ke')}
            className="border border-[#27534c] text-[#27534c] px-6 py-3 rounded-lg hover:bg-[#27534c] hover:text-white transition-colors"
          >
            Email Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;