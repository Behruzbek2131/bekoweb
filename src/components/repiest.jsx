import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const Repiest = () => {
    const [repiest, setRepiest] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // URL-dagi parametrlarni boshqarish uchun hook
    const [searchParams, setSearchParams] = useSearchParams();
    
    // Agar URL-da 'page' bo'lsa o'qiydi, bo'lmasa default 1-bet bo'ladi
    const currentPage = parseInt(searchParams.get("page")) || 1;
    const repiestPerPage = 6;

    useEffect(() => {
        fetch('https://dummyjson.com/recipes?limit=0')
            .then((res) => {
                if (!res.ok) throw new Error("Tarmoqda xatolik");
                return res.json();
            })
            .then((data) => {
                setRepiest(data.recipes || []); 
                setLoading(false);
            })
            .catch((err) => {
                alert("Xatolik yuz berdi: " + err.message);
                setLoading(false);
            });
    }, []);

    // Sahifa o'zgarganda URL-ni yangilash funksiyasi (KESH vazifasini bajaradi)
    const handlePageChange = (newPage) => {
        setSearchParams({ page: newPage });
    };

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
                            background: 'var(--card-bg)', 
                            padding: '15px', 
                            borderRadius: '8px', 
                            border: '1px solid var(--card-border)', 
                            color: 'var(--text-main)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '15px'
                        }}
                    >
                        <img 
                            src={item.image} 
                            alt={item.name} 
                            style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover', background: '#0f1115' }} 
                        />
                        <div>
                            <h3 style={{ margin: '0 0 5px 0', fontSize: '18px', fontWeight: '600' }}>{item.name}</h3>
                            <p style={{ margin: '0', fontSize: '13px', color: 'var(--text-muted)' }}>
                                <span style={{ color: 'orange' }}>{item.cuisine}</span> • {item.prepTimeMinutes + item.cookTimeMinutes} daqiqa
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination boshqaruvi */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginTop: '30px', paddingTop: '20px', borderTop: '1px solid var(--card-border)' }}>
                <button
                    onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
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
                    onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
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

export default Repiest;