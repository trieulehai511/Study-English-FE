import { useState, useEffect, useMemo } from 'react';
import { getAllTeachers } from '../api/teacherApi';
import { Link } from 'react-router-dom';

interface Teacher {
    id: number;
    name: string;
    email: string;
    teacherProfile?: {
        bio: string;
        specialties: string[];
    };
}

function Avatar({ name }: { name: string }) {
    const initials = (name || '?')
        .split(' ')
        .map((s) => s[0])
        .slice(0, 2)
        .join('')
        .toUpperCase();
    return (
        <div className="t-avatar" aria-hidden>
            {initials}
        </div>
    );
}

function SkeletonCard() {
    return (
        <div className="card t-card t-skeleton">
            <div className="t-row" />
            <div className="t-row short" />
            <div className="t-chipbar" />
        </div>
    );
}

export default function TeachersPage() {
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // UI state
    const [q, setQ] = useState('');
    const [spec, setSpec] = useState('all');

    useEffect(() => {
        (async () => {
            try {
                const res = await getAllTeachers();
                setTeachers(res.data || []);
            } catch (err) {
                console.error(err);
                setError('Không thể tải danh sách giáo viên.');
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    // Lấy danh sách tất cả specialties để filter
    const allSpecs = useMemo(() => {
        const s = new Set<string>();
        teachers.forEach((t) => t.teacherProfile?.specialties?.forEach((x) => s.add(x)));
        return ['all', ...Array.from(s)];
    }, [teachers]);

    // Apply filter + search
    const data = useMemo(() => {
        return teachers
            .filter((t) =>
                q.trim()
                    ? (t.name + ' ' + t.email + ' ' + (t.teacherProfile?.bio || '')).toLowerCase().includes(q.toLowerCase())
                    : true
            )
            .filter((t) => (spec === 'all' ? true : t.teacherProfile?.specialties?.includes(spec)));
    }, [teachers, q, spec]);

    if (loading) {
        return (
            <div className="container" style={{ padding: '24px 0' }}>
                <h1 style={{ margin: '0 0 16px', fontWeight: 900 }}>Danh sách giáo viên</h1>
                <div className="t-toolbar">
                    <input className="input" placeholder="Tìm theo tên, email, bio…" disabled />
                    <select className="input" disabled><option>Đang tải…</option></select>
                </div>
                <div className="t-grid">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            </div>
        );
    }

    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div className="container" style={{ padding: '24px 0' }}>
            <h1 style={{ margin: '0 0 16px', fontWeight: 900 }}>Danh sách giáo viên</h1>

            {/* Toolbar: search + filter */}
            <div className="t-toolbar">
                <input
                    className="input"
                    placeholder="Tìm theo tên, email, bio…"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    aria-label="Tìm kiếm giáo viên"
                />
                <select
                    className="input"
                    value={spec}
                    onChange={(e) => setSpec(e.target.value)}
                    aria-label="Lọc theo chuyên môn"
                >
                    {allSpecs.map((s) => (
                        <option key={s} value={s}>
                            {s === 'all' ? 'Tất cả chuyên môn' : s}
                        </option>
                    ))}
                </select>
            </div>

            {data.length === 0 ? (
                <p style={{ color: 'var(--muted)' }}>
                    Không tìm thấy giáo viên phù hợp. Hãy thử từ khóa khác hoặc đổi bộ lọc.
                </p>
            ) : (
                <div className="t-grid">
                    {data.map((t) => {
                        const bio = t.teacherProfile?.bio || 'Chưa có mô tả.';
                        const chips = t.teacherProfile?.specialties || [];
                        return (
                            <article key={t.id} className="card t-card">
                                <div className="t-head">
                                    <Avatar name={t.name} />
                                    <div>
                                        <h3 className="t-name">{t.name}</h3>
                                        <div className="t-email">{t.email}</div>
                                    </div>
                                </div>

                                <p className="t-bio" title={bio}>{bio}</p>

                                {chips.length > 0 && (
                                    <div className="t-chips">
                                        {chips.map((c) => (
                                            <span key={c} className="t-chip">{c}</span>
                                        ))}
                                    </div>
                                )}

                                <div className="t-actions">
                                    <Link to={`/teachers/${t.id}`} className="btn btn-primary">
                                        Xem chi tiết
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
