import { useState, useEffect } from 'react';
import { getMyBookings } from '../api/bookingApi';
import type { Booking } from '../types'; 

function MyBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await getMyBookings();
        setBookings(response.data);
      } catch (err) {
        setError('Không thể tải lịch hẹn.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) return <p>Đang tải lịch hẹn...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h1>Lịch hẹn của tôi</h1>
      {bookings.length === 0 ? (
        <p>Bạn chưa có lịch hẹn nào.</p>
      ) : (
        <ul>
          {bookings.map((booking) => (
            <li key={booking.id} style={{ border: '1px solid #ccc', marginBottom: '1rem', padding: '1rem' }}>
              <p><strong>Giáo viên:</strong> {booking.teacher.name}</p>
              <p><strong>Học viên:</strong> {booking.student.name}</p>
              <p><strong>Thời gian:</strong> {new Date(booking.startTime).toLocaleString()}</p>
              <p><strong>Trạng thái:</strong> {booking.status}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MyBookingsPage;