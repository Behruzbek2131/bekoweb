import { useEffect, useState } from "react"

const Posts = () => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 4;

    useEffect(() => {
        fetch('https://dummyjson.com/posts?limit=0')
            .then((res) => res.json())
            .then((data) => {
                setPosts(data.posts)
                setLoading(false)
            })
            .catch((err) => {
                alert("Xatolik yuz berdi: " + err)
                setLoading(false)
            })
    }, [])

    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

    const totalPages = Math.ceil(posts.length / postsPerPage);

    if (loading) {
        return <div style={{ color: '#f8fafc', padding: '20px', textAlign: 'center' }}>Yuklanmoqda...</div>
    }

    return <>
        <div className="post_page" >
            <div className="post_list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentPosts.map((post) => (
                    <div key={post.id} style={{ background: '#161920', padding: '15px', borderRadius: '8px', border: '1px solid #1e2330', color: '#f8fafc' }}>
                        <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', fontWeight: '600' }}>{post.title}</h3>
                        <p style={{ margin: '0', fontSize: '14px', color: '#94a3b8' }}>{post.body}</p>
                    </div>
                ))}

                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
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
                        {currentPage} / {totalPages}
                    </span>

                    <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        style={{
                            background: currentPage === totalPages ? '#1e2330' : 'orange',
                            color: currentPage === totalPages ? '#64748b' : '#110e0e',
                            border: 'none',
                            padding: '10px 20px',
                            borderRadius: '6px',
                            fontWeight: '600',
                            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                            transition: 'opacity 0.2s'
                        }}
                    >
                        Keyingi
                    </button>
                </div>
            </div>
        </div>
    </>
}

export default Posts