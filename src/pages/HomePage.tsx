import { Link } from "react-router-dom";

function Stat({ label, value }: { label: string; value: string }) {
    return (
        <div className="card" style={{ padding: 16, textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 900 }}>{value}</div>
            <div style={{ color: "var(--muted)", marginTop: 4, fontSize: 14 }}>{label}</div>
        </div>
    );
}

function Feature({ title, desc }: { title: string; desc: string }) {
    return (
        <div className="card" style={{ padding: 16 }}>
            <h3 style={{ margin: 0, fontWeight: 700 }}>{title}</h3>
            <p style={{ margin: "8px 0 0", color: "var(--muted)" }}>{desc}</p>
        </div>
    );
}

function HowStep({ index, title, desc }: { index: number; title: string; desc: string }) {
    return (
        <div className="card" style={{ padding: 16, display: "grid", gap: 8 }}>
            <div style={{ fontWeight: 800, color: "var(--brand)" }}>Bước {index}</div>
            <div style={{ fontWeight: 700 }}>{title}</div>
            <div style={{ color: "var(--muted)" }}>{desc}</div>
        </div>
    );
}

function Testi({ quote, name }: { quote: string; name: string }) {
    return (
        <div className="card" style={{ padding: 16, display: "grid", gap: 8 }}>
            <p style={{ margin: 0 }}>
                “{quote}”
            </p>
            <div style={{ color: "var(--muted)", fontWeight: 600 }}>— {name}</div>
        </div>
    );
}

export default function HomePage() {
    return (
        <div className="container" style={{ padding: "24px 0", display: "grid", gap: 24 }}>
            {/* HERO */}
            <section className="grid grid-2" style={{ alignItems: "center" }}>
                <div style={{ display: "grid", gap: 16 }}>
                    <h1 style={{ margin: 0, fontSize: 42, lineHeight: 1.1, fontWeight: 900 }}>
                        Học tiếng Anh 1–1 với <span style={{ color: "var(--brand)" }}>giáo viên phù hợp</span>
                    </h1>
                    <p style={{ color: "var(--muted)", margin: 0 }}>
                        Lọc theo mục tiêu (IELTS/Giao tiếp), trình độ và lịch trống. Đặt buổi học thử chỉ với 1 cú click.
                    </p>
                    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                        <Link to="/register" className="btn btn-primary">Đăng ký học thử</Link>
                        <Link to="/teachers" className="btn btn-ghost">Xem danh sách giáo viên</Link>
                    </div>
                    <div className="stats">
                        <Stat label="Giáo viên" value="120+" />
                        <Stat label="Học viên hài lòng" value="5,000+" />
                        <Stat label="Điểm hài lòng" value="4.9/5" />
                        <Stat label="Lịch trống hôm nay" value="200+" />
                    </div>
                </div>
                <div className="card" style={{ padding: 16 }}>
                    <img
                        alt="study"
                        style={{ width: "100%", borderRadius: 14, display: "block" }}
                        src="https://images.unsplash.com/photo-1584697964154-0b2415d9c2d5?q=80&w=1200&auto=format&fit=crop"
                    />
                </div>
            </section>

            {/* FEATURES */}
            <section>
                <h2 style={{ margin: "0 0 12px", fontWeight: 900 }}>Vì sao chọn chúng tôi?</h2>
                <div className="t-grid">
                    <Feature title="Tìm nhanh theo mục tiêu" desc="Giao tiếp, phát âm, IELTS… lọc theo level & thời gian rảnh." />
                    <Feature title="Học thử 25 phút miễn phí" desc="Đặt lịch ngay, không cần thẻ tín dụng." />
                    <Feature title="Lộ trình cá nhân hoá" desc="Theo dõi tiến độ, xác định mục tiêu và mốc kiểm tra rõ ràng." />
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section>
                <h2 style={{ margin: "0 0 12px", fontWeight: 900 }}>Học như thế nào?</h2>
                <div className="t-grid">
                    <HowStep index={1} title="Đăng ký học thử" desc="Tạo tài khoản và để lại nhu cầu học của bạn." />
                    <HowStep index={2} title="Chọn giáo viên" desc="Xem profile, lịch trống và đặt khung giờ phù hợp." />
                    <HowStep index={3} title="Bắt đầu buổi học 1–1" desc="Nhận phản hồi và lộ trình gợi ý sau buổi học thử." />
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section>
                <h2 style={{ margin: "0 0 12px", fontWeight: 900 }}>Học viên nói gì?</h2>
                <div className="t-grid">
                    <Testi quote="Mới 6 tuần mà speaking tự tin hẳn. Giáo viên rất tận tâm." name="Thuỷ – IELTS 6.5" />
                    <Testi quote="Lịch linh hoạt, học buổi tối tiện. App dễ dùng." name="Hưng – Giao tiếp" />
                    <Testi quote="Lộ trình rõ ràng, có bài tập theo mục tiêu cá nhân." name="Linh – IELTS 7.0" />
                </div>
            </section>

            {/* FAQ */}
            <section>
                <h2 style={{ margin: "0 0 12px", fontWeight: 900 }}>Câu hỏi thường gặp</h2>
                <div className="t-grid">
                    <div className="card" style={{ padding: 16 }}>
                        <strong>Học thử có mất phí không?</strong>
                        <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>Không. Buổi học thử 25 phút hoàn toàn miễn phí.</p>
                    </div>
                    <div className="card" style={{ padding: 16 }}>
                        <strong>Tôi có thể đổi giáo viên?</strong>
                        <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>Có. Bạn có thể đặt lại lịch với giáo viên khác bất cứ lúc nào.</p>
                    </div>
                    <div className="card" style={{ padding: 16 }}>
                        <strong>Học online trên nền tảng nào?</strong>
                        <p style={{ margin: "6px 0 0", color: "var(--muted)" }}>Google Meet/Zoom, link được gửi sau khi đặt lịch.</p>
                    </div>
                </div>
            </section>

            {/* CTA BOTTOM */}
            <section className="card" style={{ padding: 20, display: "grid", gap: 12, textAlign: "center" }}>
                <h3 style={{ margin: 0, fontWeight: 900 }}>Sẵn sàng học thử miễn phí?</h3>
                <p style={{ margin: 0, color: "var(--muted)" }}>Đăng ký tài khoản và chọn khung giờ chỉ trong 1 phút.</p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                    <Link to="/register" className="btn btn-primary">Bắt đầu ngay</Link>
                    <Link to="/teachers" className="btn btn-ghost">Xem giáo viên</Link>
                </div>
            </section>
        </div>
    );
}

