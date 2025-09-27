import { Helmet } from 'react-helmet-async';
import Header from '../homepage/navbar';
import Footer from '../homepage/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Wifi, Projector, Coffee, Car, Camera, Phone, Mail } from 'lucide-react';

const MeetingsEventsPage = () => {
  const venues = [
    {
      id: 1,
      name: "The Valley Conference Hall",
      capacity: "120 guests",
      description: "Our main conference facility with panoramic valley views, perfect for large corporate events and conferences.",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0316.jpg",
      features: ["Valley Views", "Air Conditioning", "Natural Light", "Stage Area"],
      layouts: [
        { name: "Theatre", capacity: 120 },
        { name: "Classroom", capacity: 80 },
        { name: "U-Shape", capacity: 40 },
        { name: "Boardroom", capacity: 30 }
      ]
    },
    {
      id: 2,
      name: "The Boardroom",
      capacity: "20 guests",
      description: "An intimate boardroom setting ideal for executive meetings and small group discussions.",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0317.jpg",
      features: ["Executive Setting", "Privacy", "High-Speed Internet", "Climate Control"],
      layouts: [
        { name: "Boardroom", capacity: 20 },
        { name: "U-Shape", capacity: 16 }
      ]
    },
    {
      id: 3,
      name: "The Garden Pavilion",
      capacity: "80 guests",
      description: "An outdoor venue surrounded by beautiful gardens, perfect for cocktail receptions and team building activities.",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0318.jpg",
      features: ["Garden Setting", "Outdoor Space", "Flexible Layout", "Natural Ambiance"],
      layouts: [
        { name: "Cocktail", capacity: 80 },
        { name: "Banquet", capacity: 60 }
      ]
    }
  ];

  const services = [
    {
      icon: Projector,
      title: "Audio Visual Equipment",
      description: "State-of-the-art AV equipment including projectors, screens, sound systems, and microphones."
    },
    {
      icon: Wifi,
      title: "High-Speed Internet",
      description: "Complimentary high-speed Wi-Fi throughout all meeting venues and common areas."
    },
    {
      icon: Coffee,
      title: "Catering Services",
      description: "Customized catering options from coffee breaks to full banquet meals."
    },
    {
      icon: Car,
      title: "Transportation",
      description: "Airport transfers and local transportation arrangements for your guests."
    },
    {
      icon: Camera,
      title: "Photography Services",
      description: "Professional photography and videography services for your special events."
    },
    {
      icon: Users,
      title: "Event Coordination",
      description: "Dedicated event coordinators to ensure your event runs smoothly from start to finish."
    }
  ];

  const packages = [
    {
      name: "Half Day Package",
      duration: "4 hours",
      price: "KES 15,000",
      includes: [
        "Venue rental",
        "Basic AV equipment",
        "2 coffee breaks",
        "Stationery",
        "Wi-Fi access"
      ]
    },
    {
      name: "Full Day Package",
      duration: "8 hours",
      price: "KES 25,000",
      includes: [
        "Venue rental",
        "Complete AV setup",
        "2 coffee breaks",
        "Lunch",
        "Stationery",
        "Wi-Fi access",
        "Event coordinator"
      ]
    },
    {
      name: "Residential Package",
      duration: "2-3 days",
      price: "From KES 45,000",
      includes: [
        "Accommodation",
        "All meals",
        "Venue rental",
        "AV equipment",
        "Team building activities",
        "Airport transfers",
        "Event coordinator"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Meetings & Events - Great Rift Valley Lodge</title>
        <meta name="description" content="Host your corporate meetings, conferences, and special events at Great Rift Valley Lodge with stunning valley views and professional facilities." />
      </Helmet>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-[#27534c] to-[#1c3d38] text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Meetings & Events</h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto">
                Host memorable corporate events and meetings with breathtaking valley views and professional service.
              </p>
            </div>
          </div>
        </div>

        {/* Venues Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Event Venues</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our versatile venues, each designed to accommodate different types of events and group sizes.
            </p>
          </div>

          <div className="space-y-12">
            {venues.map((venue, index) => (
              <Card key={venue.id} className="overflow-hidden">
                <div className={`grid grid-cols-1 lg:grid-cols-2 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <CardTitle className="text-2xl text-[#27534c]">{venue.name}</CardTitle>
                      <Badge className="bg-[#27534c]">{venue.capacity}</Badge>
                    </div>
                    
                    <p className="text-gray-600 mb-6">{venue.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Features:</h4>
                      <div className="flex flex-wrap gap-2">
                        {venue.features.map((feature, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Layout Options:</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {venue.layouts.map((layout, idx) => (
                          <div key={idx} className="text-sm">
                            <span className="font-medium">{layout.name}:</span>
                            <span className="text-gray-600 ml-1">{layout.capacity} guests</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Event Services</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We provide comprehensive event services to ensure your meeting or event is successful.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <service.icon className="w-12 h-12 text-[#27534c]" />
                    </div>
                    <CardTitle className="text-xl text-[#27534c]">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Packages Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Event Packages</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our carefully crafted packages or let us customize one for your specific needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-[#27534c]">{pkg.name}</CardTitle>
                  <p className="text-gray-600">{pkg.duration}</p>
                  <div className="text-3xl font-bold text-gray-900 mt-2">{pkg.price}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {pkg.includes.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-[#27534c] rounded-full mr-3"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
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
                <Phone className="w-6 h-6 mr-3" />
                <div>
                  <p className="font-semibold">Call Us</p>
                  <p>+254 711 019 900</p>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Mail className="w-6 h-6 mr-3" />
                <div>
                  <p className="font-semibold">Email Us</p>
                  <p>events@riftvalley-resort.co.ke</p>
                </div>
              </div>
            </div>

            <Button className="bg-white text-[#27534c] hover:bg-gray-100 px-8 py-3 text-lg">
              Request a Quote
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default MeetingsEventsPage;