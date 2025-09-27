import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { format, parseISO } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Calendar, User } from 'lucide-react';

const BookingVerify = () => {
  const location = useLocation();
  const [bookingData, setBookingData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Parse URL query params
  const searchParams = new URLSearchParams(location.search);
  const ref = searchParams.get('ref');
  const id = searchParams.get('id');
  const guest = searchParams.get('guest');
  const checkin = searchParams.get('checkin');
  const checkout = searchParams.get('checkout');
  const chalet = searchParams.get('chalet');

  // Format date safely
  const formatDate = (dateString: string) => {
    try {
      let date = parseISO(dateString);
      if (isNaN(date.getTime())) throw new Error('Invalid date');
      return format(date, 'PPP');
    } catch {
      return dateString;
    }
  };

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        if (ref) {
          // Call backend API
          const res = await fetch(`/api/bookings/status/${ref}`);
          const data = await res.json();

          if (res.ok) {
            setBookingData({
              reference: ref,
              id: data.data?.id || id,
              guest: guest?.replace(/_/g, ' ') || data.data?.guestName,
              checkIn: checkin || data.data?.checkIn,
              checkOut: checkout || data.data?.checkOut,
              chaletName: chalet?.replace(/_/g, ' ') || data.data?.chaletName,
              status: data.data?.status || 'Confirmed',
            });
          } else {
            setBookingData(null);
          }
        }
      } catch (err) {
        console.error('Booking fetch error:', err);
        setBookingData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [ref, id, guest, checkin, checkout, chalet]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading booking verification...</p>
      </div>
    );
  }

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center text-red-600">
            <h2 className="text-xl font-semibold mb-2">Invalid Booking</h2>
            <p>Booking not found or verification failed.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const checkInDate = formatDate(bookingData.checkIn);
  const checkOutDate = formatDate(bookingData.checkOut);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <Card className="bg-white shadow-lg">
          <CardHeader className="text-center border-b border-gray-200">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Check className="w-6 h-6 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">Booking Verification</CardTitle>
            <p className="text-gray-600 mt-2">Reference: {bookingData.reference}</p>
            <p className="text-sm text-gray-500">Booking ID: {bookingData.id}</p>
          </CardHeader>

          <CardContent className="p-6 space-y-6">
            {/* Chalet */}
            <div>
              <h3 className="font-semibold text-lg">Property</h3>
              <p className="text-gray-600">{bookingData.chaletName}</p>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Check-in</p>
                <p className="font-medium">{checkInDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Check-out</p>
                <p className="font-medium">{checkOutDate}</p>
              </div>
            </div>

            {/* Guest */}
            <div>
              <h3 className="font-semibold text-lg">Guest</h3>
              <p className="text-gray-600">{bookingData.guest}</p>
            </div>

            {/* Status */}
            <div>
              <h3 className="font-semibold text-lg">Status</h3>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                {bookingData.status}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BookingVerify;
