import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Users, Minus, Plus, Clock, MapPin } from 'lucide-react';
import { format, isBefore, startOfToday } from 'date-fns';
import { cn } from '@/lib/utils';
import { Experience, BookingFormData } from '../types';
import { useToast } from '@/hooks/use-toast';

interface ExperienceBookingModalProps {
  experience: Experience | null;
  isOpen: boolean;
  onClose: () => void;
}

const ExperienceBookingModal = ({ experience, isOpen, onClose }: ExperienceBookingModalProps) => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: '',
  });

  if (!experience) return null;

  const basePrice = parseInt(experience.price.replace(/[^\d]/g, ''));
  const totalAmount = basePrice * numberOfGuests;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate) {
      toast({
        title: 'Date Required',
        description: 'Please select a date for your experience.',
        variant: 'destructive',
      });
      return;
    }

    if (!customerInfo.firstName || !customerInfo.lastName || !customerInfo.email || !customerInfo.phone) {
      toast({
        title: 'Information Required',
        description: 'Please fill in all required customer information.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    try {
      const bookingData: BookingFormData = {
        experienceId: experience.id,
        experienceTitle: experience.title,
        selectedDate,
        numberOfGuests,
        customerInfo,
        totalAmount,
      };

      // Simulate API call (using bookingData)
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Booking submitted:', bookingData);

      toast({
        title: 'Booking Confirmed!',
        description: `Your ${experience.title} experience has been booked for ${format(selectedDate, 'PPP')}.`,
        variant: 'default',
      });

      // Reset form
      setSelectedDate(null);
      setNumberOfGuests(1);
      setCustomerInfo({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        specialRequests: '',
      });

      onClose();
    } catch (error) {
      toast({
        title: 'Booking Failed',
        description: 'There was an error processing your booking. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGuestChange = (increment: boolean) => {
    if (increment && numberOfGuests < 20) {
      setNumberOfGuests(prev => prev + 1);
    } else if (!increment && numberOfGuests > 1) {
      setNumberOfGuests(prev => prev - 1);
    }
  };

  const isDateDisabled = (date: Date) => {
    return isBefore(date, startOfToday());
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#27534c]">
            Book {experience.title}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Experience Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-start space-x-4">
              <img
                src={experience.image}
                alt={experience.title}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{experience.title}</h3>
                <div className="flex items-center text-sm text-gray-600 mt-1">
                  <Clock className="w-4 h-4 mr-1" />
                  <span className="mr-4">{experience.duration}</span>
                  <Users className="w-4 h-4 mr-1" />
                  <span>{experience.groupSize}</span>
                </div>
                <div className="flex items-center text-sm text-gray-600 mt-1">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>Great Rift Valley, Naivasha</span>
                </div>
              </div>
            </div>
          </div>

          {/* Date Selection */}
          <div className="space-y-2">
            <Label htmlFor="date">Select Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !selectedDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate || undefined}
                  onSelect={(date) => setSelectedDate(date || null)}
                  disabled={isDateDisabled}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Number of Guests */}
          <div className="space-y-2">
            <Label>Number of Guests *</Label>
            <div className="flex items-center space-x-4">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => handleGuestChange(false)}
                disabled={numberOfGuests <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="text-lg font-semibold w-12 text-center">{numberOfGuests}</span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => handleGuestChange(true)}
                disabled={numberOfGuests >= 20}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Customer Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Customer Information</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={customerInfo.firstName}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, firstName: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={customerInfo.lastName}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, lastName: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo(prev => ({ ...prev, phone: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="specialRequests">Special Requests</Label>
              <Textarea
                id="specialRequests"
                value={customerInfo.specialRequests}
                onChange={(e) => setCustomerInfo(prev => ({ ...prev, specialRequests: e.target.value }))}
                placeholder="Any dietary requirements, accessibility needs, or special requests..."
                rows={3}
              />
            </div>
          </div>

          {/* Price Summary */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span>{experience.price} × {numberOfGuests} guest{numberOfGuests > 1 ? 's' : ''}</span>
              <span>KES {totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg border-t pt-2">
              <span>Total</span>
              <span>KES {totalAmount.toLocaleString()}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#27534c] hover:bg-[#1c3d38]"
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : `Book for KES ${totalAmount.toLocaleString()}`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ExperienceBookingModal;
