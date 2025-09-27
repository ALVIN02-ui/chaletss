import { Helmet } from 'react-helmet-async';
import Header from '../homepage/navbar';
import Footer from '../homepage/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, Phone, Utensils } from 'lucide-react';

const FoodBeveragePage = () => {
  const restaurants = [
    {
      id: 1,
      name: "The Valley Restaurant",
      description: "Our main dining restaurant offering international cuisine with spectacular valley views.",
      cuisine: "International",
      hours: "6:30 AM - 10:30 PM",
      location: "Main Lodge",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0313.jpg",
      features: ["Valley Views", "Indoor & Outdoor Seating", "Buffet & A la Carte"]
    },
    {
      id: 2,
      name: "The Golf Clubhouse",
      description: "Casual dining with light meals and refreshments overlooking the golf course.",
      cuisine: "Continental",
      hours: "7:00 AM - 6:00 PM",
      location: "Golf Course",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0314.jpg",
      features: ["Golf Course Views", "Light Meals", "Beverages"]
    },
    {
      id: 3,
      name: "The Terrace Bar",
      description: "Enjoy cocktails and light snacks while watching the sunset over the valley.",
      cuisine: "Bar & Snacks",
      hours: "4:00 PM - 11:00 PM",
      location: "Main Terrace",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0315.jpg",
      features: ["Sunset Views", "Cocktails", "Live Music"]
    }
  ];

  const specialties = [
    {
      name: "Nyama Choma",
      description: "Traditional Kenyan grilled meat served with ugali and sukuma wiki",
      price: "KES 2,500"
    },
    {
      name: "Fresh Tilapia",
      description: "Lake Naivasha tilapia grilled to perfection with local herbs",
      price: "KES 1,800"
    },
    {
      name: "Valley Sunset Cocktail",
      description: "Our signature cocktail perfect for watching the sunset",
      price: "KES 800"
    },
    {
      name: "International Buffet",
      description: "Daily changing buffet featuring international and local dishes",
      price: "KES 3,200"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Food & Beverage - Great Rift Valley Lodge</title>
        <meta name="description" content="Discover our dining options featuring international cuisine, local specialties, and spectacular valley views." />
      </Helmet>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-[#27534c] to-[#1c3d38] text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Food & Beverage</h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto">
                Savor exceptional cuisine while enjoying breathtaking views of the Great Rift Valley.
              </p>
            </div>
          </div>
        </div>

        {/* Restaurants Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Dining Venues</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From fine dining to casual meals, we offer a variety of dining experiences to suit every taste.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {restaurants.map((restaurant) => (
              <Card key={restaurant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-[#27534c]">
                    {restaurant.cuisine}
                  </Badge>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl text-[#27534c]">{restaurant.name}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-gray-600">{restaurant.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>{restaurant.hours}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{restaurant.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {restaurant.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Specialties Section */}
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Specialties</h2>
              <p className="text-lg text-gray-600">
                Taste the flavors of Kenya and international cuisine prepared by our expert chefs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {specialties.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex-shrink-0">
                    <Utensils className="w-6 h-6 text-[#27534c]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <span className="text-[#27534c] font-semibold">{item.price}</span>
                    </div>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="mt-16 text-center">
            <Card className="max-w-md mx-auto">
              <CardHeader>
                <CardTitle className="text-xl text-[#27534c]">Reservations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  For restaurant reservations and special dietary requirements, please contact us.
                </p>
                <div className="flex items-center justify-center text-[#27534c]">
                  <Phone className="w-4 h-4 mr-2" />
                  <span className="font-semibold">+254 711 019 900</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default FoodBeveragePage;