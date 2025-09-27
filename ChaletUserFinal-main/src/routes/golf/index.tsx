import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '../homepage/navbar';
import Footer from '../homepage/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Phone, Trophy, Users, Calendar, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const GolfPage = () => {
  const courseFeatures = [
    { title: "18-Hole Championship Course", description: "Designed to challenge golfers of all skill levels with stunning valley views from every hole." },
    { title: "Spectacular Views", description: "Play with breathtaking panoramic views of the Great Rift Valley, Lake Naivasha, and Aberdare Mountains." },
    { title: "Professional Standard", description: "Maintained to international standards with well-manicured fairways and greens." },
    { title: "All Weather Play", description: "Enjoy year-round golfing with our excellent drainage system and climate conditions." }
  ];

  const facilities = [
    { icon: Trophy, title: "Pro Shop", description: "Fully stocked pro shop with the latest golf equipment, apparel, and accessories." },
    { icon: Users, title: "Golf Lessons", description: "Professional golf instruction available for beginners and advanced players." },
    { icon: Calendar, title: "Tournament Hosting", description: "Host corporate tournaments and golf events with our professional event coordination." }
  ];

  const rates = [
    { category: "Weekday Rates", periods: [ { time: "6:00 AM - 12:00 PM", resident: "KES 3,500", nonResident: "USD 45" }, { time: "12:00 PM - 6:00 PM", resident: "KES 2,800", nonResident: "USD 35" } ] },
    { category: "Weekend Rates", periods: [ { time: "6:00 AM - 12:00 PM", resident: "KES 4,200", nonResident: "USD 55" }, { time: "12:00 PM - 6:00 PM", resident: "KES 3,500", nonResident: "USD 45" } ] }
  ];

  // Modal states
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isPackageModalOpen, setIsPackageModalOpen] = useState(false);

  // Booking form state
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    message: ''
  });

  // Package request form state
  const [packageData, setPackageData] = useState({
    name: '',
    email: '',
    phone: '',
    packageType: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, type: 'booking' | 'package') => {
    const { name, value } = e.target;
    if (type === 'booking') {
      setBookingData(prev => ({ ...prev, [name]: value }));
    } else {
      setPackageData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', bookingData);
    alert('Your tee time booking has been submitted! We will contact you shortly.');
    setBookingData({ name: '', email: '', phone: '', preferredDate: '', message: '' });
    setIsBookingModalOpen(false);
  };

  const handlePackageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Package request submitted:', packageData);
    alert('Your golf package request has been submitted! We will contact you shortly.');
    setPackageData({ name: '', email: '', phone: '', packageType: '', message: '' });
    setIsPackageModalOpen(false);
  };

  return (
    <>
      <Helmet>
        <title>Golf - Great Rift Valley Lodge</title>
        <meta name="description" content="Play golf on our 18-hole championship course with spectacular views of the Great Rift Valley, Lake Naivasha, and Aberdare Mountains." />
      </Helmet>
      <Header />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div 
          className="relative bg-cover bg-center py-32"
          style={{
            backgroundImage: "url('https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksgrvl-done-15th-hole-final.jpg')"
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Championship Golf Course</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Experience world-class golf with breathtaking views of the Great Rift Valley.
            </p>
          </div>
        </div>

        {/* Course Overview */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Course Overview</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our 18-hole championship golf course is carved into the escarpment of the Great Rift Valley, 
              offering golfers a unique and challenging experience with some of the most spectacular views in Kenya.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {courseFeatures.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg text-[#27534c]">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Facilities */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Golf Facilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {facilities.map((facility, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <facility.icon className="w-12 h-12 text-[#27534c]" />
                    </div>
                    <CardTitle className="text-xl text-[#27534c]">{facility.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{facility.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Rates */}
          <div className="bg-white rounded-xl p-8 shadow-sm mb-16">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Green Fees</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {rates.map((rate, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl text-[#27534c] text-center">{rate.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {rate.periods.map((period, idx) => (
                        <div key={idx} className="border rounded-lg p-4">
                          <div className="text-center mb-3">
                            <Badge variant="outline">{period.time}</Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-center">
                            <div>
                              <p className="text-sm text-gray-600">Residents</p>
                              <p className="font-semibold text-[#27534c]">{period.resident}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Non-Residents</p>
                              <p className="font-semibold text-[#27534c]">{period.nonResident}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Booking Section */}
          <div className="bg-[#27534c] text-white py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-3xl font-bold mb-6">Book Your Tee Time</h2>
              <p className="text-xl mb-8">
                Reserve your spot on our championship course and experience golf like never before.
              </p>
              
              <div className="flex items-center justify-center mb-8">
                <Phone className="w-6 h-6 mr-3" />
                <div>
                  <p className="font-semibold">Golf Pro Shop</p>
                  <p>+254 711 019 900</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  className="bg-white text-[#27534c] hover:bg-gray-100 px-8 py-3 text-lg"
                  onClick={() => setIsBookingModalOpen(true)}
                >
                  Book Tee Time
                </Button>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-[#27534c] px-8 py-3 text-lg"
                  onClick={() => setIsPackageModalOpen(true)}
                >
                  Golf Packages
                </Button>
              </div>
            </div>
          </div>

          {/* Booking Modal */}
          {isBookingModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
              <Card className="w-full max-w-lg mx-4 p-6 relative">
                <button
                  onClick={() => setIsBookingModalOpen(false)}
                  className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
                >
                  <X className="w-5 h-5" />
                </button>
                <CardHeader>
                  <CardTitle className="text-2xl text-[#27534c]">Book Your Tee Time</CardTitle>
                  <p className="text-gray-600 mt-1">Fill in your details and we’ll contact you to confirm your booking.</p>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4" onSubmit={handleBookingSubmit}>
                    <Input name="name" placeholder="Full Name" value={bookingData.name} onChange={(e) => handleChange(e, 'booking')} required />
                    <Input name="email" type="email" placeholder="Email Address" value={bookingData.email} onChange={(e) => handleChange(e, 'booking')} required />
                    <Input name="phone" type="tel" placeholder="Phone Number" value={bookingData.phone} onChange={(e) => handleChange(e, 'booking')} required />
                    <Input name="preferredDate" type="date" placeholder="Preferred Date" value={bookingData.preferredDate} onChange={(e) => handleChange(e, 'booking')} required />
                    <Textarea name="message" placeholder="Additional Requests" value={bookingData.message} onChange={(e) => handleChange(e, 'booking')} rows={3} />
                    <Button type="submit" className="w-full bg-[#27534c] hover:bg-[#1c3d38] text-white py-3 font-semibold rounded-lg transition">
                      Submit Booking
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Package Modal */}
          {isPackageModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
              <Card className="w-full max-w-lg mx-4 p-6 relative">
                <button
                  onClick={() => setIsPackageModalOpen(false)}
                  className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
                >
                  <X className="w-5 h-5" />
                </button>
                <CardHeader>
                  <CardTitle className="text-2xl text-[#27534c]">Request Golf Package</CardTitle>
                  <p className="text-gray-600 mt-1">Tell us your preferences and we’ll create a package tailored for you.</p>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4" onSubmit={handlePackageSubmit}>
                    <Input name="name" placeholder="Full Name" value={packageData.name} onChange={(e) => handleChange(e, 'package')} required />
                    <Input name="email" type="email" placeholder="Email Address" value={packageData.email} onChange={(e) => handleChange(e, 'package')} required />
                    <Input name="phone" type="tel" placeholder="Phone Number" value={packageData.phone} onChange={(e) => handleChange(e, 'package')} required />
                    <Input name="packageType" placeholder="Package Type" value={packageData.packageType} onChange={(e) => handleChange(e, 'package')} required />
                    <Textarea name="message" placeholder="Additional Requests" value={packageData.message} onChange={(e) => handleChange(e, 'package')} rows={3} />
                    <Button type="submit" className="w-full bg-[#27534c] hover:bg-[#1c3d38] text-white py-3 font-semibold rounded-lg transition">
                      Submit Request
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}

        </div>
      </div>

      <Footer />
    </>
  );
};

export default GolfPage;
