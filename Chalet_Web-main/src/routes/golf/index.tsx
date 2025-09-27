import { Helmet } from 'react-helmet-async';
import Header from '../homepage/navbar';
import Footer from '../homepage/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Phone, Trophy, Users, Calendar } from 'lucide-react';

const GolfPage = () => {
  const courseFeatures = [
    {
      title: "18-Hole Championship Course",
      description: "Designed to challenge golfers of all skill levels with stunning valley views from every hole."
    },
    {
      title: "Spectacular Views",
      description: "Play with breathtaking panoramic views of the Great Rift Valley, Lake Naivasha, and Aberdare Mountains."
    },
    {
      title: "Professional Standard",
      description: "Maintained to international standards with well-manicured fairways and greens."
    },
    {
      title: "All Weather Play",
      description: "Enjoy year-round golfing with our excellent drainage system and climate conditions."
    }
  ];

  const facilities = [
    {
      icon: Trophy,
      title: "Pro Shop",
      description: "Fully stocked pro shop with the latest golf equipment, apparel, and accessories."
    },
    {
      icon: Users,
      title: "Golf Lessons",
      description: "Professional golf instruction available for beginners and advanced players."
    },
    {
      icon: Calendar,
      title: "Tournament Hosting",
      description: "Host corporate tournaments and golf events with our professional event coordination."
    }
  ];

  const rates = [
    {
      category: "Weekday Rates",
      periods: [
        { time: "6:00 AM - 12:00 PM", resident: "KES 3,500", nonResident: "USD 45" },
        { time: "12:00 PM - 6:00 PM", resident: "KES 2,800", nonResident: "USD 35" }
      ]
    },
    {
      category: "Weekend Rates",
      periods: [
        { time: "6:00 AM - 12:00 PM", resident: "KES 4,200", nonResident: "USD 55" },
        { time: "12:00 PM - 6:00 PM", resident: "KES 3,500", nonResident: "USD 45" }
      ]
    }
  ];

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

          {/* Course Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-[#27534c]">Course Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold text-gray-900">Total Length</p>
                    <p className="text-gray-600">6,815 yards</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Par</p>
                    <p className="text-gray-600">72</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Course Rating</p>
                    <p className="text-gray-600">73.2</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Slope Rating</p>
                    <p className="text-gray-600">131</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <div className="flex items-center text-gray-600 mb-2">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>Open daily: 6:00 AM - 6:30 PM</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>Great Rift Valley, Naivasha</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-[#27534c]">Signature Holes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-[#27534c] pl-4">
                  <h4 className="font-semibold text-gray-900">15th Hole - "Valley View"</h4>
                  <p className="text-gray-600 text-sm">
                    Par 3, 185 yards. This spectacular hole offers panoramic views of the Great Rift Valley 
                    and requires precision to navigate the elevated green.
                  </p>
                </div>
                <div className="border-l-4 border-[#27534c] pl-4">
                  <h4 className="font-semibold text-gray-900">7th Hole - "Lake View"</h4>
                  <p className="text-gray-600 text-sm">
                    Par 4, 420 yards. A challenging dogleg right with stunning views of Lake Naivasha 
                    and the surrounding wildlife.
                  </p>
                </div>
                <div className="border-l-4 border-[#27534c] pl-4">
                  <h4 className="font-semibold text-gray-900">18th Hole - "The Finisher"</h4>
                  <p className="text-gray-600 text-sm">
                    Par 5, 540 yards. A memorable finishing hole that brings you back to the clubhouse 
                    with views of the lodge and valley beyond.
                  </p>
                </div>
              </CardContent>
            </Card>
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
          <div className="bg-white rounded-xl p-8 shadow-sm">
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
            
            <div className="text-center mt-8">
              <p className="text-sm text-gray-600 mb-4">
                * Rates include green fees and caddie fees. Cart rental available separately.
              </p>
              <p className="text-sm text-gray-600 mb-6">
                * Special rates available for lodge guests and group bookings.
              </p>
            </div>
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
              <Button className="bg-white text-[#27534c] hover:bg-gray-100 px-8 py-3 text-lg">
                Book Tee Time
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#27534c] px-8 py-3 text-lg">
                Golf Packages
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default GolfPage;