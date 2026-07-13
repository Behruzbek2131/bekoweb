import { useState, useEffect } from 'react';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 5;

    useEffect(() => {
        fetch('https://dummyjson.com/users?limit=0')
            .then((res) => res.json())
            .then((data) => {
                setUsers(data.users);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Xatolik:", err);
                setLoading(false);
            });
    }, []);

    // Qaysi userlarni ekranda ko'rsatishni hisoblash
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

    // Umumiy sahifalar soni
    const totalPages = Math.ceil(users.length / usersPerPage);

    if (loading) {
        return <div style={{ color: '#f8fafc', padding: '20px' , textAlign: 'center' }}>Yuklanmoqda...</div>;
    }

    return (
        <div className="users_page" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>

            {/* Userlar ro'yxati */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentUsers.map((user) => (
                    <div
                        key={user.id}
                        style={{
                            background: '#161920',
                            padding: '15px',
                            borderRadius: '8px',
                            border: '1px solid #1e2330',
                            color: '#f8fafc',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px'
                        }}
                    >
                        <img
                            src={user.image}
                            alt={user.firstName}
                            style={{
                                width: '45px',
                                height: '45px',
                                borderRadius: '50%',
                                background: '#0f1115',
                                objectFit: 'cover'
                            }}
                        />
                        <div>
                            <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>
                                {user.firstName} {user.lastName}
                            </h4>
                            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#94a3b8' }}>
                                {user.email}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination boshqaruvi */}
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
    );
};

export default Users;