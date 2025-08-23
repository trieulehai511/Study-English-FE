import { useState, useEffect, useMemo } from 'react';
import { getMyBookings } from '../api/bookingApi';
import type { Booking } from '../types';

function Avatar({ name }: { name: string }) {
    const initials = (name || '?')
        .split(' ')
        .map((s) => s[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
    return <div className="t-avatar" aria-hidden>{initials}</div>;
}

const fmtDate = new Intl.DateTimeFormat('vi-VN', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
});

function StatusBadge({ status }: { status: string }) {
    const s = status.toLowerCase();
    const map: Record<string, string> = {
        pending: 'Đang chờ',
        confirmed: 'Đã xác nhận',
        cancelled: 'Đã hủy',
        completed: 'Hoàn thành',
    };
    const label = map[s] ?? status;
    return <span className={`mb-badge ${s}`}>{label}</span>;
}

function SkeletonCard() {
    return (
        <div className="card mb-card mb-skeleton">
            <div className="mb-skel-row" />
            <div className="mb-skel-row short" />
        </div>
    );
}

export default function MyBookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            try {
                const res = await getMyBookings();
                setBookings(res.data || []);
            } catch (err) {
                console.error(err);
                setError('Không thể tải lịch hẹn.');
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const now = Date.now();

    const { upcoming, past } = useMemo(() => {
        const up: Booking[] = [];
        const pa: Booking[] = [];
        for (const b of bookings) {
            const t = +new Date(b.startTime);
            (t >= now ? up : pa).push(b);
        }
        up.sort((a, b) => +new Date(a.startTime) - +new Date(b.startTime));
        pa.sort((a, b) => +new Date(b.startTime) - +new Date(a.startTime));
        return { upcoming: up, past: pa };
    }, [bookings, now]);

    if (loading) {
        return (
            <div className="container" style={{ padding: '24px 0' }}>
                <h1 style={{ margin: '0 0 16px', fontWeight: 900 }}>Lịch hẹn của tôi</h1>
                <div className="mb-grid">
                    {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
                </div>
            </div>
        );
    }

    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div className="container" style={{ padding: '24px 0' }}>
            <h1 style={{ margin: '0 0 16px', fontWeight: 900 }}>Lịch hẹn của tôi</h1>

            {bookings.length === 0 ? (
                <div className="card mb-empty">
                    <p>Bạn chưa có lịch hẹn nào.</p>
                </div>
            ) : (
                <>
                    {/* Nhóm sắp tới */}
                    <section>
                        <h3 className="mb-section-title">Sắp tới</h3>
                        {upcoming.length === 0 ? (
                            <div className="card mb-empty"><p>Không có lịch hẹn sắp tới.</p></div>
                        ) : (
                            <div className="mb-grid">
                                {upcoming.map((b) => (
                                    <article key={b.id} className="card mb-card">
                                        <div className="mb-head">
                                            <Avatar name={b.teacher?.name || 'GV'} />
                                            <div className="mb-meta">
                                                <div className="mb-line">
                                                    <strong>{b.teacher?.name}</strong>
                                                    <StatusBadge status={b.status} />
                                                </div>
                                                <div className="mb-sub">
                                                    Học viên: {b.student?.name}
                                                </div>
                                                <div className="mb-time">
                                                    {fmtDate.format(new Date(b.startTime))}
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Nhóm đã qua */}
                    <section style={{ marginTop: 20 }}>
                        <h3 className="mb-section-title">Đã qua</h3>
                        {past.length === 0 ? (
                            <div className="card mb-empty"><p>Chưa có lịch hẹn cũ.</p></div>
                        ) : (
                            <div className="mb-grid">
                                {past.map((b) => (
                                    <article key={b.id} className="card mb-card">
                                        <div className="mb-head">
                                            <Avatar name={b.teacher?.name || 'GV'} />
                                            <div className="mb-meta">
                                                <div className="mb-line">
                                                    <strong>{b.teacher?.name}</strong>
                                                    <StatusBadge status={b.status} />
                                                </div>
                                                <div className="mb-sub">
                                                    Học viên: {b.student?.name}
                                                </div>
                                                <div className="mb-time">
                                                    {fmtDate.format(new Date(b.startTime))}
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </section>
                </>
            )}
        </div>
    );
}
