import { useEffect, useState } from "react";

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 6;

    useEffect(() => {
        // 1. Avval keshda ma'lumot bor-yo'qligini tekshiramiz
        const cachedPosts = localStorage.getItem("cached_posts");

        if (cachedPosts) {
            // Agar keshda bo'lsa, o'shani steytga yozamiz (API'ga so'rov ketmaydi)
            setPosts(JSON.parse(cachedPosts));
            setLoading(false);
        } else {
            // Agar kesh bo'sh bo'lsa, API'dan tortamiz
            fetch('https://dummyjson.com/posts?limit=0')
                .then((res) => {
                    if (!res.ok) throw new Error("Tarmoqda xatolik yuz berdi");
                    return res.json();
                })
                .then((data) => {
                    const fetchedPosts = data.posts || [];
                    setPosts(fetchedPosts);
                    // Ma'lumotni keshga yozib qo'yamiz
                    localStorage.setItem("cached_posts", JSON.stringify(fetchedPosts));
                    setLoading(false);
                })
                .catch((err) => {
                    alert("Xatolik yuz berdi: " + err.message);
                    setLoading(false);
                });
        }
    }, []);

    // Keshni tozalab, ma'lumotlarni yangitdan yangilash funksiyasi (ixtiyoriy)
    const handleRefreshData = () => {
        setLoading(true);
        localStorage.removeItem("cached_posts"); // Keshni o'chirish
        fetch('https://dummyjson.com/posts?limit=0')
            .then((res) => res.json())
            .then((data) => {
                setPosts(data.posts || []);
                localStorage.setItem("cached_posts", JSON.stringify(data.posts));
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

    const totalPages = Math.ceil(posts.length / postsPerPage);

    if (loading) {
        return <div style={{ color: '#f8fafc', padding: '20px', textAlign: 'center' }}>Yuklanmoqda...</div>;
    }

    return (
        <div className="posts_page" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
            
            {/* Keshni yangilash tugmasi */}
            <div style={{ marginBottom: '15px', textAlign: 'right' }}>
                <button 
                    onClick={handleRefreshData}
                    style={{
                        background: 'transparent',
                        color: 'orange',
                        border: '1px solid orange',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: '600'
                    }}
                >
                    🔄 Keshni Yangilash
                </button>
            </div>

            {/* Postlar ro'yxati */}
            <div className="posts_list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentPosts.map((post) => (
                    <div 
                        key={post.id} 
                        style={{ 
                            background: 'var(--card-bg)', 
                            padding: '15px', 
                            borderRadius: '8px', 
                            border: '1px solid var(--card-border)', 
                            color: 'var(--text-main)' 
                        }}
                    >
                        <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', fontWeight: '600' }}>{post.title}</h3>
                        <p style={{ margin: '0', fontSize: '14px', color: 'var(--text-muted)' }}>{post.body}</p>
                    </div>
                ))}
            </div>

            {/* Pagination boshqaruvi */}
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
                    {currentPage} / {totalPages || 1}
                </span>

                <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages || totalPages === 0}
                    style={{
                        background: currentPage === totalPages || totalPages === 0 ? 'var(--card-border)' : 'orange',
                        color: currentPage === totalPages || totalPages === 0 ? 'var(--text-muted)' : '#110e0e',
                        border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: '600', cursor: currentPage === totalPages || totalPages === 0 ? 'not-allowed' : 'pointer'
                    }}
                >
                    Keyingi
                </button>
            </div>
        </div>
    );
};

export default Posts;