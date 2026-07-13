import { useEffect, useState } from "react";

const Comments = () => {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);
    const commentsPerPage = 5;

    useEffect(() => {
        // dummyjson'dan barcha sharhlarni tortamiz
        fetch('https://dummyjson.com/comments?limit=0')
            .then((res) => {
                if (!res.ok) throw new Error("Tarmoqda xatolik yuz berdi");
                return res.json();
            })
            .then((data) => {
                setComments(data.comments || []);
                setLoading(false);
            })
            .catch((err) => {
                alert("Xatolik yuz berdi: " + err.message);
                setLoading(false);
            });
    }, []);

    // Pagination hisob-kitobi
    const indexOfLastComment = currentPage * commentsPerPage;
    const indexOfFirstComment = indexOfLastComment - commentsPerPage;
    const currentComments = comments.slice(indexOfFirstComment, indexOfLastComment);

    const totalPages = Math.ceil(comments.length / commentsPerPage);

    if (loading) {
        return <div style={{ color: '#f8fafc', padding: '20px', textAlign: 'center' }}>Yuklanmoqda...</div>;
    }

    return (
        <div className="comments_page" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>

            {/* Sharhlar ro'yxati */}
            <div className="comments_list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentComments.map((comment) => (
                    <div
                        key={comment.id}
                        style={{
                            background: '#161920',
                            padding: '15px',
                            borderRadius: '8px',
                            border: '1px solid #1e2330',
                            color: '#f8fafc',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px'
                        }}
                    >
                        {/* Sharh qoldirgan foydalanuvchi ma'lumotlari */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontWeight: '600', fontSize: '15px', color: 'orange' }}>
                                {comment.user?.fullName || comment.user?.username || "Anonim"}
                            </span>
                            {/* Layklar soni */}
                            <span style={{ fontSize: '13px', color: '#64748b', background: '#0f1115', padding: '2px 8px', borderRadius: '12px', border: '1px solid #1e2330' }}>
                                ❤️ {comment.likes}
                            </span>
                        </div>

                        {/* Sharh matni */}
                        <p style={{ margin: '0', fontSize: '14px', color: '#e2e8f0', lineHeight: '1.5' }}>
                            {comment.body}
                        </p>
                    </div>
                ))}
            </div>

            {/* Pagination boshqaruvi */}
            <div style={{
                display: 'flex',
                justifyContent: 'center', // To'g'ri yozilishi
                alignItems: 'center',
                gap: '20px',
                marginTop: '30px',
                paddingTop: '20px',
                borderTop: '1px solid #1e2330'
            }}>
                <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    style={{
                        background: currentPage === 1 ? '#1e2330' : 'orange',
                        color: currentPage === 1 ? '#64748b' : '#110e0e',
                        border: 'none',
                        padding: '10px 20px',
                        borderRadius: '6px',
                        fontWeight: '600',
                        cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                        transition: 'opacity 0.2s'
                    }}
                >
                    Oldingi
                </button>

                <span style={{ color: '#f8fafc', fontWeight: '500' }}>
                    {currentPage} / {totalPages || 1}
                </span>

                <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages || totalPages === 0}
                    style={{
                        background: currentPage === totalPages || totalPages === 0 ? '#1e2330' : 'orange',
                        color: currentPage === totalPages || totalPages === 0 ? '#64748b' : '#110e0e',
                        border: 'none',
                        padding: '10px 20px',
                        borderRadius: '6px',
                        fontWeight: '600',
                        cursor: currentPage === totalPages || totalPages === 0 ? 'not-allowed' : 'pointer',
                        transition: 'opacity 0.2s'
                    }}
                >
                    Keyingi
                </button>
            </div>
        </div>
    );
};

export default Comments;