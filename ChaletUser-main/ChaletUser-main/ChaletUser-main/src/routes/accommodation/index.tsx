import { Helmet } from 'react-helmet-async';
import Header from '../homepage/navbar';
import Footer from '../homepage/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { API_URL } from '@/config';
import { Chalet } from '../homepage/chalet-display-types';
import { Link } from 'react-router-dom';
import { BedDouble, Users, MapPin, Wifi, Tv, Bath } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface ApiResponse {
  message: string;
  chalets: Chalet[];
}

const AccommodationPage = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['allChalets'],
    queryFn: async () => {
      const response = await axios.get<ApiResponse>(`${API_URL}/v1/chalets/all-chalets`);
      return response.data.chalets;
    },
  });

  const getAmenityIcon = (name: string) => {
    switch (name) {
      case 'Wi-Fi':
        return <Wifi className="w-4 h-4" />;
      case 'TV with DSTV':
        return <Tv className="w-4 h-4" />;
      case 'En-suite Bathrooms':
        return <Bath className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const ChaletSkeleton = () => (
    <Card className="overflow-hidden">
      <Skeleton className="w-full h-64" />
      <CardContent className="p-6 space-y-4">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="flex space-x-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-10 w-full" />
      </CardContent>
    </Card>
  );

  return (
    <>
      <Helmet>
        <title>Accommodation - Great Rift Valley Lodge</title>
        <meta name="description" content="Discover our luxury chalets with stunning views of the Great Rift Valley, Lake Naivasha, and Aberdare Mountains." />
      </Helmet>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-[#27534c] to-[#1c3d38] text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Accommodation</h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto">
                Choose from our collection of luxury chalets, each offering spectacular views and modern amenities.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-wrap gap-4 items-center">
              <h2 className="text-lg font-semibold text-gray-900">Filter by View:</h2>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="cursor-pointer hover:bg-[#27534c] hover:text-white">
                  Golf Course View
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-[#27534c] hover:text-white">
                  Lake Naivasha View
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-[#27534c] hover:text-white">
                  Aberdare View
                </Badge>
                <Badge variant="outline" className="cursor-pointer hover:bg-[#27534c] hover:text-white">
                  Garden View
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Chalets Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {error && (
            <div className="text-center py-10 text-red-600">
              <p>Error loading accommodation. Please try again later.</p>
            </div>
          )}

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <ChaletSkeleton key={i} />
              ))}
            </div>
          ) : !data || data.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">No Rooms Available</h3>
              <p className="text-gray-600 mb-8">
                We're sorry, but there are no accommodations available at the moment. Please check back soon for new listings or contact us for assistance.
              </p>
              <Button asChild className="bg-[#27534c] hover:bg-[#1c3d38]">
                <a href="https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/hotel-contacts" target="_blank" rel="noopener noreferrer">
                  Contact Us
                </a>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.map((chalet) => (
                <Card key={chalet.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img
                      src={chalet.images.find(img => img.isMain)?.url || chalet.images[0]?.url}
                      alt={chalet.name}
                      className="w-full h-64 object-cover"
                    />
                    <Badge className="absolute top-4 left-4 bg-[#27534c]">
                      {chalet.type}
                    </Badge>
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="text-xl text-[#27534c]">{chalet.name}</CardTitle>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">{chalet.locationName}</span>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-gray-600 text-sm line-clamp-2">{chalet.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        <span>Up to {chalet.rooms.reduce((sum, room) => sum + room.capacity, 0)} guests</span>
                      </div>
                      <div className="flex items-center">
                        <BedDouble className="w-4 h-4 mr-1" />
                        <span>{chalet.roomCount} rooms</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {chalet.amenities.slice(0, 3).map((amenity) => (
                        <div key={amenity.id} className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                          {getAmenityIcon(amenity.name)}
                          <span>{amenity.name}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t">
                      <div>
                        <span className="text-2xl font-bold text-[#27534c]">
                          KES {parseInt(chalet.basePrice).toLocaleString()}
                        </span>
                        <span className="text-gray-500 text-sm"> / night</span>
                      </div>
                      <Button asChild className="bg-[#27534c] hover:bg-[#1c3d38]">
                        <Link to={`/chalets/${chalet.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AccommodationPage;