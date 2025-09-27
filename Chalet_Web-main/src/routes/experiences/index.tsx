import { Helmet } from 'react-helmet-async';
import Header from '../homepage/navbar';
import Footer from '../homepage/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, Users, MapPin, Camera, Binoculars, Mountain, Waves, TreePine } from 'lucide-react';
import { useState } from 'react';
import ExperienceBookingModal from './components/ExperienceBookingModal';
import PackageBookingModal from './components/PackageBookingModal';
import { Experience, ExperiencePackage } from './types';

const ExperiencesPage = () => {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<ExperiencePackage | null>(null);
  const [isExperienceModalOpen, setIsExperienceModalOpen] = useState(false);
  const [isPackageModalOpen, setIsPackageModalOpen] = useState(false);

  const experiences = [
    {
      id: 1,
      title: "Lake Naivasha Boat Safari",
      description: "Explore the beautiful Lake Naivasha on a guided boat safari. Spot hippos, diverse bird species, and enjoy the serene waters surrounded by acacia forests.",
      duration: "2-3 hours",
      groupSize: "2-12 people",
      price: "KES 3,500 per person",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0319.jpg",
      icon: Waves,
      highlights: ["Hippo Watching", "Bird Watching", "Photography", "Scenic Views"],
      includes: ["Boat transfer", "Professional guide", "Life jackets", "Refreshments"]
    },
    {
      id: 2,
      title: "Hell's Gate National Park",
      description: "Adventure through Hell's Gate National Park with cycling, hiking, and rock climbing. Experience dramatic landscapes and diverse wildlife.",
      duration: "Full day",
      groupSize: "4-20 people",
      price: "KES 4,800 per person",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0320.jpg",
      icon: Mountain,
      highlights: ["Cycling Safari", "Rock Climbing", "Gorge Walking", "Wildlife Viewing"],
      includes: ["Park fees", "Bicycle rental", "Guide", "Lunch", "Transportation"]
    },
    {
      id: 3,
      title: "Mount Longonot Hiking",
      description: "Hike to the rim of Mount Longonot crater for spectacular 360-degree views of the Great Rift Valley and surrounding landscapes.",
      duration: "4-5 hours",
      groupSize: "2-15 people",
      price: "KES 3,200 per person",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0321.jpg",
      icon: TreePine,
      highlights: ["Crater Rim Walk", "Panoramic Views", "Photography", "Nature Walk"],
      includes: ["Park fees", "Professional guide", "Transportation", "Water"]
    },
    {
      id: 4,
      title: "Crescent Island Walking Safari",
      description: "Walk among giraffes, zebras, and antelopes on this unique island sanctuary in Lake Naivasha. Perfect for close wildlife encounters.",
      duration: "2-3 hours",
      groupSize: "2-10 people",
      price: "KES 2,800 per person",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0322.jpg",
      icon: Binoculars,
      highlights: ["Walking Safari", "Wildlife Photography", "Giraffe Encounters", "Bird Watching"],
      includes: ["Island entry", "Boat transfer", "Guide", "Refreshments"]
    },
    {
      id: 5,
      title: "Cultural Village Visit",
      description: "Experience authentic Kenyan culture with visits to local Maasai villages. Learn about traditional customs, crafts, and way of life.",
      duration: "3-4 hours",
      groupSize: "2-20 people",
      price: "KES 2,500 per person",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0323.jpg",
      icon: Users,
      highlights: ["Cultural Immersion", "Traditional Dances", "Craft Making", "Local Cuisine"],
      includes: ["Village visit", "Cultural guide", "Traditional meal", "Transportation"]
    },
    {
      id: 6,
      title: "Photography Safari",
      description: "Capture the beauty of the Great Rift Valley with a professional photography guide. Perfect for both beginners and experienced photographers.",
      duration: "Half or full day",
      groupSize: "2-8 people",
      price: "KES 5,500 per person",
      image: "https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/media/great-rift-valley-lodge-and-golf-resort-imageLinksimg_0324.jpg",
      icon: Camera,
      highlights: ["Professional Guidance", "Scenic Locations", "Wildlife Photography", "Landscape Shots"],
      includes: ["Photography guide", "Transportation", "Equipment tips", "Photo editing session"]
    }
  ];

  const packages = [
    {
      name: "Adventure Package",
      duration: "3 days / 2 nights",
      price: "KES 25,000 per person",
      experiences: ["Hell's Gate National Park", "Mount Longonot Hiking", "Lake Naivasha Boat Safari"],
      includes: ["Accommodation", "All meals", "All activities", "Transportation", "Professional guides"]
    },
    {
      name: "Wildlife & Culture Package",
      duration: "2 days / 1 night",
      price: "KES 18,000 per person",
      experiences: ["Crescent Island Walking Safari", "Cultural Village Visit", "Lake Naivasha Boat Safari"],
      includes: ["Accommodation", "All meals", "All activities", "Transportation", "Cultural guide"]
    },
    {
      name: "Photography Package",
      duration: "4 days / 3 nights",
      price: "KES 35,000 per person",
      experiences: ["Photography Safari", "Hell's Gate National Park", "Mount Longonot Hiking", "Lake Naivasha Boat Safari"],
      includes: ["Accommodation", "All meals", "All activities", "Professional photography guide", "Equipment rental"]
    }
  ];

  const handleExperienceBooking = (experience: Experience) => {
    setSelectedExperience(experience);
    setIsExperienceModalOpen(true);
  };

  // const handlePackageBooking = (pkg: ExperiencePackage) => {
  //   setSelectedPackage(pkg);
  //   setIsPackageModalOpen(true);
  // };

  return (
    <>
      <Helmet>
        <title>Experiences - Great Rift Valley Lodge</title>
        <meta name="description" content="Discover amazing experiences around Great Rift Valley Lodge including wildlife safaris, hiking, cultural visits, and adventure activities." />
      </Helmet>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-[#27534c] to-[#1c3d38] text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Unforgettable Experiences</h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto">
                Discover the wonders of the Great Rift Valley through our carefully curated experiences and adventures.
              </p>
            </div>
          </div>
        </div>

        {/* Experiences Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Experiences</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From wildlife safaris to cultural immersion, adventure activities to peaceful nature walks, 
              we offer experiences for every type of traveler.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {experiences.map((experience) => (
              <Card key={experience.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="relative">
                    <img
                      src={experience.image}
                      alt={experience.title}
                      className="w-full h-64 md:h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <div className="bg-white rounded-full p-2">
                        <experience.icon className="w-6 h-6 text-[#27534c]" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <CardHeader className="p-0 mb-4">
                      <CardTitle className="text-xl text-[#27534c] mb-2">{experience.title}</CardTitle>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="outline" className="text-xs">
                          <Clock className="w-3 h-3 mr-1" />
                          {experience.duration}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          <Users className="w-3 h-3 mr-1" />
                          {experience.groupSize}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="p-0 space-y-4">
                      <p className="text-gray-600 text-sm">{experience.description}</p>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-2">Highlights:</h4>
                        <div className="flex flex-wrap gap-1">
                          {experience.highlights.map((highlight, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t">
                        <div>
                          <span className="text-lg font-bold text-[#27534c]">{experience.price}</span>
                        </div>
                        <Button 
                          className="bg-[#27534c] hover:bg-[#1c3d38] text-sm"
                          onClick={() => handleExperienceBooking(experience)}
                        >
                          Book Now
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Experience Packages */}
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Experience Packages</h2>
              <p className="text-lg text-gray-600">
                Combine multiple experiences with our specially designed packages for the ultimate Great Rift Valley adventure.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {packages.map((pkg, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <CardTitle className="text-xl text-[#27534c]">{pkg.name}</CardTitle>
                    <p className="text-gray-600">{pkg.duration}</p>
                    <div className="text-2xl font-bold text-gray-900 mt-2">{pkg.price}</div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Experiences Included:</h4>
                        <ul className="space-y-1">
                          {pkg.experiences.map((exp, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-center">
                              <div className="w-2 h-2 bg-[#27534c] rounded-full mr-2"></div>
                              {exp}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Package Includes:</h4>
                        <ul className="space-y-1">
                          {pkg.includes.map((item, idx) => (
                            <li key={idx} className="text-sm text-gray-600 flex items-center">
                              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Section */}
        <div className="bg-[#27534c] text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-6">Ready for Your Adventure?</h2>
            <p className="text-xl mb-8">
              Contact our experiences team to customize your perfect Great Rift Valley adventure.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="flex items-center justify-center">
                <MapPin className="w-6 h-6 mr-3" />
                <div>
                  <p className="font-semibold">Location</p>
                  <p>Great Rift Valley, Naivasha</p>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Clock className="w-6 h-6 mr-3" />
                <div>
                  <p className="font-semibold">Available</p>
                  <p>Daily 6:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-white text-[#27534c] hover:bg-gray-100 px-8 py-3 text-lg"
                onClick={() => window.open('https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/hotel-contacts', '_blank')}
              >
                Book Experience
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-[#27534c] px-8 py-3 text-lg"
                onClick={() => window.open('https://www.heritage-eastafrica.com/greatriftvalleylodgeandgolfresort/hotel-contacts', '_blank')}
              >
                Custom Package
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modals */}
      <ExperienceBookingModal
        experience={selectedExperience}
        isOpen={isExperienceModalOpen}
        onClose={() => {
          setIsExperienceModalOpen(false);
          setSelectedExperience(null);
        }}
      />

      <PackageBookingModal
        package={selectedPackage}
        isOpen={isPackageModalOpen}
        onClose={() => {
          setIsPackageModalOpen(false);
          setSelectedPackage(null);
        }}
      />

      <Footer />
    </>
  );
};

export default ExperiencesPage;