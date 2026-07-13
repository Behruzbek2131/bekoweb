import { useEffect, useState } from "react";

const Repiest = () => {
    const [repiest, setRepiest] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);
    const repiestPerPage = 5;

    useEffect(() => {
        // Haqiqiy ishlaydigan recipes endpointi
        fetch('https://dummyjson.com/recipes?limit=0')
            .then((res) => {
                if (!res.ok) throw new Error("Tarmoqda xatolik");
                return res.json();
            })
            .then((data) => {
                // Kelgan ma'lumotni saqlaymiz
                setRepiest(data.recipes || []); 
                setLoading(false);
            })
            .catch((err) => {
                alert("Xatolik yuz berdi: " + err.message);
                setLoading(false);
            });
    }, []);

    const indexOfLastRepiest = currentPage * repiestPerPage;
    const indexOfFirstRepiest = indexOfLastRepiest - repiestPerPage;
    const currentRepiest = repiest.slice(indexOfFirstRepiest, indexOfLastRepiest);

    const totalPages = Math.ceil(repiest.length / repiestPerPage);

    if (loading) {
        return <div style={{ color: '#f8fafc', padding: '20px', textAlign: 'center' }}>Yuklanmoqda...</div>;
    }

    return (
        <div className="repiest_page" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
            
            {/* Retseptlar ro'yxati */}
            <div className="repiest_list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentRepiest.map((item) => (
                    <div 
                        key={item.id} 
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
                        {/* Retsept rasmi */}
                        <img 
                            src={item.image} 
                            alt={item.name} 
                            style={{ 
                                width: '60px', 
                                height: '60px', 
                                borderRadius: '8px', 
                                objectFit: 'cover',
                                background: '#0f1115'
                            }} 
                        />
                        <div>
                            {/* Retsept nomi */}
                            <h3 style={{ margin: '0 0 5px 0', fontSize: '18px', fontWeight: '600' }}>
                                {item.name}
                            </h3>
                            {/* Oshxona turi va Tayyorlanish vaqti */}
                            <p style={{ margin: '0', fontSize: '13px', color: '#94a3b8' }}>
                                <span style={{ color: 'orange' }}>{item.cuisine}</span> • {item.prepTimeMinutes + item.cookTimeMinutes} daqiqa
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

export default Repiest;