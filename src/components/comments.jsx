import { useEffect, useState } from "react";

const Comments = () => {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Qidiruv qiymati uchun steyt
    const [searchQuery, setSearchQuery] = useState("");
    
    const [currentPage, setCurrentPage] = useState(1);
    const commentsPerPage = 6;

    useEffect(() => {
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

    // 1. Qidiruv bo'yicha filtrlash (Sharh matni yoki foydalanuvchi ismi bo'yicha)
    const filteredComments = comments.filter((comment) => {
        const bodyMatch = comment.body.toLowerCase().includes(searchQuery.toLowerCase());
        const nameMatch = (comment.user?.fullName || "").toLowerCase().includes(searchQuery.toLowerCase());
        return bodyMatch || nameMatch;
    });

    // 2. Pagination hisob-kitobi (Filtrlangan massiv ustida ishlaydi)
    const indexOfLastComment = currentPage * commentsPerPage;
    const indexOfFirstComment = indexOfLastComment - commentsPerPage;
    const currentComments = filteredComments.slice(indexOfFirstComment, indexOfLastComment);

    const totalPages = Math.ceil(filteredComments.length / commentsPerPage);

    // Qidiruv yozilganda sahifani avtomatik 1-betga qaytarish
    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
        setCurrentPage(1); 
    };

    if (loading) {
        return <div style={{ color: '#f8fafc', padding: '20px', textAlign: 'center' }}>Yuklanmoqda...</div>;
    }

    return (
        <div className="comments_page" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
            
            {/* Qidiruv Inputi */}
            <div style={{ marginBottom: '20px' }}>
                <input 
                    type="text" 
                    placeholder="Sharhlardan yoki ismlardan qidiring..." 
                    value={searchQuery}
                    onChange={handleSearchChange}
                    style={{
                        width: '100%',
                        padding: '12px 15px',
                        background: 'var(--card-bg)',
                        border: '1px solid orange',
                        borderRadius: '6px',
                        color: 'var(--text-main)',
                        fontSize: '15px',
                        outline: 'none',
                        transition: 'box-shadow 0.3s'
                    }}
                    onFocus={(e) => e.target.style.boxShadow = '0 0 8px rgba(255, 166, 0, 0.4)'}
                    onBlur={(e) => e.target.style.boxShadow = 'none'}
                />
            </div>

            {/* Sharhlar ro'yxati */}
            <div className="comments_list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentComments.length > 0 ? (
                    currentComments.map((comment) => (
                        <div 
                            key={comment.id} 
                            style={{ 
                                background: 'var(--card-bg)', 
                                padding: '15px', 
                                borderRadius: '8px', 
                                border: '1px solid var(--card-border)', 
                                color: 'var(--text-main)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: '600', fontSize: '15px', color: 'orange' }}>
                                    {comment.user?.fullName || comment.user?.username || "Anonim"}
                                </span>
                                <span style={{ fontSize: '13px', color: 'var(--text-muted)', background: 'var(--bg-main)', padding: '2px 8px', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
                                    ❤️ {comment.likes}
                                </span>
                            </div>
                            <p style={{ margin: '0', fontSize: '14px', color: 'var(--text-main)', lineHeight: '1.5' }}>
                                {comment.body}
                            </p>
                        </div>
                    ))
                ) : (
                    <div style={{ textAlignment: 'center', color: 'var(--text-muted)', padding: '20px', textAlign: 'center' }}>
                        Hech qanday sharh topilmadi 😕
                    </div>
                )}
            </div>

            {/* Pagination boshqaruvi */}
            {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginTop: '30px', paddingTop: '20px', borderTop: '1px solid var(--card-border)' }}>
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        style={{
                            background: currentPage === 1 ? 'var(--card-border)' : 'orange',
                            color: currentPage === 1 ? 'var(--text-muted)' : '#110e0e',
                            border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '600', cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
                        }}
                    >
                        Oldingi
                    </button>

                    <span style={{ color: 'var(--text-main)', fontWeight: '500' }}>
                        {currentPage} / {totalPages}
                    </span>

                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        style={{
                            background: currentPage === totalPages ? 'var(--card-border)' : 'orange',
                            color: currentPage === totalPages ? 'var(--text-muted)' : '#110e0e',
                            border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '600', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
                        }}
                    >
                        Keyingi
                    </button>
                </div>
            )}
        </div>
    );
};

export default Comments;