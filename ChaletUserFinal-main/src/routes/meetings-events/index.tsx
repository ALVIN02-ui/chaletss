import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '../homepage/navbar';
import Footer from '../homepage/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea'; // Add Textarea if not already available
import { X } from 'lucide-react';

const MeetingsEventsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Quote request submitted:', formData);
    alert('Your request has been submitted! Our events team will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsModalOpen(false);
  };

  return (
    <>
      <Helmet>
        <title>Meetings & Events - Great Rift Valley Lodge</title>
        <meta
          name="description"
          content="Host your corporate meetings, conferences, and special events at Great Rift Valley Lodge with stunning valley views and professional facilities."
        />
      </Helmet>
      <Header />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-[#27534c] to-[#1c3d38] text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Meetings & Events</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Host memorable corporate events and meetings with breathtaking valley views and professional service.
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-[#27534c] text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Plan Your Event?</h2>
            <p className="text-xl mb-8">
              Contact our events team to discuss your requirements and get a customized quote.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="flex items-center justify-center">
                <p className="font-semibold">Call Us: +254 711 019 900</p>
              </div>
              <div className="flex items-center justify-center">
                <p className="font-semibold">Email Us: events@riftvalley-resort.co.ke</p>
              </div>
            </div>

            <Button
              className="bg-white text-[#27534c] hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded-lg transition duration-200"
              onClick={() => setIsModalOpen(true)}
            >
              Request a Quote
            </Button>
          </div>
        </div>
      </div>

      <Footer />

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <Card className="w-full max-w-lg mx-4 p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
            >
              <X className="w-5 h-5" />
            </button>
            <CardHeader>
              <CardTitle className="text-2xl text-[#27534c]">Request a Quote</CardTitle>
              <p className="text-gray-600 mt-1">Fill in your details and we’ll get back to you shortly.</p>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <Input
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
                <Input
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <Input
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
                <Textarea
                  name="message"
                  placeholder="Your Message / Event Details"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={4}
                />
                <Button
                  type="submit"
                  className="w-full bg-[#27534c] hover:bg-[#1c3d38] text-white py-3 font-semibold rounded-lg transition"
                >
                  Submit Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};

export default MeetingsEventsPage;
