import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTeacherById } from '../api/teacherApi';
import { getAvailabilitiesByTeacherId } from '../api/availabilityApi';
import { createTrialBooking } from '../api/bookingApi';
import type { Teacher, Availability } from '../types';

function Avatar({ name }: { name: string }) {
    const initials = (name || '?')
        .split(' ')
        .map(s => s[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
    return <div className="t-avatar" aria-hidden>{initials}</div>;
}

const fmt = new Intl.DateTimeFormat('vi-VN', {
    weekday: 'short', day: '2-digit', month: '2-digit',
    hour: '2-digit', minute: '2-digit'
});
function fmtRange(start: string, end: string) {
    const s = new Date(start), e = new Date(end);
    return `${fmt.format(s)} – ${fmt.format(e)}`;
}

export default function TeacherDetailPage() {
    const { id } = useParams<{ id: string }>();
    const [teacher, setTeacher] = useState<Teacher | null>(null);
    const [availabilities, setAvailabilities] = useState<Availability[]>([]);
    const [loading, setLoading] = useState(true);
    const [bookingBusy, setBookingBusy] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        (async () => {
            if (!id) return;
            try {
                const teacherId = parseInt(id, 10);
                const [tRes, aRes] = await Promise.all([
                    getTeacherById(teacherId),
                    getAvailabilitiesByTeacherId(teacherId),
                ]);
                setTeacher(tRes.data);
                setAvailabilities(aRes.data || []);
            } catch (err) {
                console.error(err);
                setError('Không thể tải thông tin chi tiết.');
            } finally {
                setLoading(false);
            }
        })();
    }, [id]);

    const chips = teacher?.teacherProfile?.specialties || [];
    const bio = teacher?.teacherProfile?.bio || 'Giáo viên chưa cập nhật giới thiệu.';

    const groupedSlots = useMemo(() => {
        // Nhóm slot theo ngày (YYYY-MM-DD) để hiển thị gọn
        const map = new Map<string, Availability[]>();
        for (const s of availabilities) {
            const d = new Date(s.startTime);
            const key = d.toISOString().slice(0, 10);
            const arr = map.get(key) || [];
            arr.push(s);
            map.set(key, arr);
        }
        return Array.from(map.entries())
            .sort(([a], [b]) => (a < b ? -1 : 1))
            .map(([key, arr]) => ({
                dateKey: key,
                dayLabel: new Intl.DateTimeFormat('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit' })
                    .format(new Date(key)),
                slots: arr.sort((x, y) => +new Date(x.startTime) - +new Date(y.startTime)),
            }));
    }, [availabilities]);

    const handleBooking = async (slot: Availability) => {
        if (!teacher) return;

        // Hỏi trước khi đặt
        const msg = `Bạn có chắc muốn đặt lịch thử với ${teacher.name} vào lúc ${fmtRange(slot.startTime, slot.endTime)}?`;
        if (!window.confirm(msg)) return;

        try {
            setBookingBusy(slot.startTime);
            await createTrialBooking({ teacherId: teacher.id, startTime: slot.startTime });
            alert('Đặt lịch thành công! Giáo viên sẽ sớm xác nhận.');

            // Block slot vừa đặt (đánh dấu booked)
            setAvailabilities(prev =>
                prev.map(s => s.id === slot.id ? { ...s, booked: true } : s)
            );
        } catch (err: any) {
            const msg = err?.response?.data?.message || 'Không thể đặt lịch. Vui lòng thử lại.';
            alert(`Lỗi: ${msg}`);
        } finally {
            setBookingBusy(null);
        }
    };

    if (loading) {
        return (
            <div className="container" style={{ padding: '24px 0' }}>
                <div className="card td-top t-skeleton">
                    <div className="t-row" />
                    <div className="t-row short" />
                </div>
                <div className="card td-slots t-skeleton" style={{ marginTop: 12 }}>
                    <div className="t-row" />
                    <div className="t-row" />
                </div>
            </div>
        );
    }

    if (error) return <p style={{ color: 'red' }}>{error}</p>;
    if (!teacher) return <p>Không có thông tin giáo viên.</p>;

    return (
        <div className="container" style={{ padding: '24px 0' }}>
            {/* Thông tin giáo viên */}
            <section className="card td-top">
                <div className="td-head">
                    <Avatar name={teacher.name} />
                    <div className="td-meta">
                        <h1 className="td-name">{teacher.name}</h1>
                        <div className="td-email">{teacher.email}</div>
                        {chips.length > 0 && (
                            <div className="t-chips">
                                {chips.map((c) => <span key={c} className="t-chip">{c}</span>)}
                            </div>
                        )}
                    </div>
                    <div className="td-actions">
                        <Link to="/teachers" className="btn btn-ghost">← Quay lại danh sách</Link>
                    </div>
                </div>
                <p className="td-bio">{bio}</p>
            </section>

            {/* Lịch rảnh */}
            <section className="card td-slots">
                <h3 style={{ margin: '0 0 12px', fontWeight: 800 }}>Các khung giờ có thể đặt lịch</h3>

                {groupedSlots.length === 0 ? (
                    <p style={{ color: 'var(--muted)' }}>Giáo viên chưa có lịch rảnh.</p>
                ) : (
                    <div className="td-slot-groups">
                        {groupedSlots.map(({ dateKey, dayLabel, slots }) => (
                            <div key={dateKey} className="td-slot-group">
                                <div className="td-slot-date">{dayLabel}</div>
                                <div className="td-slot-grid">
                                    {slots.map((s) => (
                                        <button
                                            key={s.id}
                                            className="btn td-slot-btn"
                                            onClick={() => handleBooking(s)}
                                            disabled={bookingBusy === s.startTime || (s as any).booked}
                                            title={fmtRange(s.startTime, s.endTime)}
                                        >
                                            {(s as any).booked ? 'Đã đặt' :
                                                new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit' })
                                                    .format(new Date(s.startTime))}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
