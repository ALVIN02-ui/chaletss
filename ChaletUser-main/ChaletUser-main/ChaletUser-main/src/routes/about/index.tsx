import { Helmet } from 'react-helmet-async';
import Header from '../homepage/navbar';
import Footer from '../homepage/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Users, Award, Clock } from 'lucide-react';

const AboutPage = () => {
  const stats = [
    { icon: MapPin, label: 'Prime Location', value: 'Great Rift Valley' },
    { icon: Users, label: 'Guests Served', value: '10,000+' },
    { icon: Award, label: 'Years of Excellence', value: '15+' },
    { icon: Clock, label: 'Available', value: '24/7 Support' },
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Great Rift Valley Lodge</title>
        <meta name="description" content="Learn about Great Rift Valley Lodge & Golf Resort - your premier destination for luxury accommodation in Kenya's Great Rift Valley." />
      </Helmet>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-[#27534c] to-[#1c3d38] text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">About Great Rift Valley Lodge</h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto">
                Experience luxury accommodation in the heart of Kenya's Great Rift Valley with breathtaking views and world-class amenities.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-4">
                    <stat.icon className="w-12 h-12 text-[#27534c]" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-[#27534c]">Our Story</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    Nestled in the heart of Kenya's Great Rift Valley, Great Rift Valley Lodge & Golf Resort 
                    has been providing exceptional hospitality experiences for over 15 years. Our lodge offers 
                    stunning panoramic views of the valley, Lake Naivasha, and the Aberdare Mountains.
                  </p>
                  <p className="text-gray-600">
                    We pride ourselves on offering luxury accommodation that seamlessly blends with the natural 
                    beauty of our surroundings. Each chalet is designed to provide comfort while maintaining 
                    harmony with the environment.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-[#27534c]">Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    To provide our guests with an unforgettable experience that combines luxury accommodation, 
                    exceptional service, and the natural beauty of Kenya's Great Rift Valley.
                  </p>
                  <p className="text-gray-600">
                    We are committed to sustainable tourism practices that preserve our environment while 
                    supporting the local community and providing economic opportunities.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-[#27534c]">Spectacular Views</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Enjoy breathtaking views of the Great Rift Valley, Lake Naivasha, Aberdare Mountains, 
                    and our championship golf course from every chalet.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-[#27534c]">World-Class Golf</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Play on our 18-hole championship golf course designed to challenge golfers of all skill 
                    levels while offering stunning valley views.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-[#27534c]">Luxury Accommodation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Stay in our beautifully appointed chalets featuring modern amenities, private terraces, 
                    and panoramic views of the surrounding landscape.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AboutPage;