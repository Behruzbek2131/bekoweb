import { useEffect, useState } from "react";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [sortType, setSortType] = useState("default"); // default, cheap, expensive
    
    const productsPerPage = 6;

    useEffect(() => {
        fetch('https://dummyjson.com/products?limit=0')
            .then((res) => {
                if (!res.ok) throw new Error("Tarmoqda xatolik yuz berdi");
                return res.json();
            })
            .then((data) => {
                setProducts(data.products || []);
                setLoading(false);
            })
            .catch((err) => {
                alert("Xatolik yuz berdi: " + err.message);
                setLoading(false);
            });
    }, []);

    // 1. Saralash logikasi (Asl massivni buzmaslik uchun nusxa olamiz)
    const sortedProducts = [...products].sort((a, b) => {
        if (sortType === "cheap") {
            return a.price - b.price; // Arzondan qimmatga
        }
        if (sortType === "expensive") {
            return b.price - a.price; // Qimmatdan arzonga
        }
        return 0; // Default tartib
    });

    // 2. Pagination hisob-kitobi (Saralangan massiv ustida ishlaydi)
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

    if (loading) {
        return <div style={{ color: '#f8fafc', padding: '20px', textAlign: 'center' }}>Yuklanmoqda...</div>;
    }

    return (
        <div className="products_page" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
            
            {/* Saralash tugmalari bloki */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <button 
                    onClick={() => { setSortType("default"); setCurrentPage(1); }}
                    style={{
                        background: sortType === "default" ? "orange" : "var(--card-bg)",
                        color: sortType === "default" ? "black" : "var(--text-main)",
                        border: "1px solid orange", padding: "8px 12px", borderRadius: "6px", cursor: "pointer", fontWeight: "600"
                    }}
                >
                    Default
                </button>
                <button 
                    onClick={() => { setSortType("cheap"); setCurrentPage(1); }}
                    style={{
                        background: sortType === "cheap" ? "orange" : "var(--card-bg)",
                        color: sortType === "cheap" ? "black" : "var(--text-main)",
                        border: "1px solid orange", padding: "8px 12px", borderRadius: "6px", cursor: "pointer", fontWeight: "600"
                    }}
                >
                    Arzonidan ⬆️
                </button>
                <button 
                    onClick={() => { setSortType("expensive"); setCurrentPage(1); }}
                    style={{
                        background: sortType === "expensive" ? "orange" : "var(--card-bg)",
                        color: sortType === "expensive" ? "black" : "var(--text-main)",
                        border: "1px solid orange", padding: "8px 12px", borderRadius: "6px", cursor: "pointer", fontWeight: "600"
                    }}
                >
                    Qimmatidan ⬇️
                </button>
            </div>

            {/* Mahsulotlar ro'yxati */}
            <div className="products_list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentProducts.map((product) => (
                    <div 
                        key={product.id} 
                        style={{ 
                            background: 'var(--card-bg)', 
                            padding: '15px', 
                            borderRadius: '8px', 
                            border: '1px solid var(--card-border)', 
                            color: 'var(--text-main)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '15px'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: 1 }}>
                            <img 
                                src={product.thumbnail || product.images[0]} 
                                alt={product.title} 
                                style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover', background: '#0f1115', border: '1px solid var(--card-border)' }} 
                            />
                            <div>
                                <h3 style={{ margin: '0 0 5px 0', fontSize: '16px', fontWeight: '600' }}>{product.title}</h3>
                                <p style={{ margin: '0', fontSize: '13px', color: 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: '1', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {product.description}
                                </p>
                            </div>
                        </div>
                        <div style={{ textAlign: 'right', minWidth: '80px' }}>
                            <span style={{ color: 'orange', fontWeight: '700', fontSize: '16px', display: 'block' }}>${product.price}</span>
                            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>⭐ {product.rating}</span>
                        </div>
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
                <span style={{ color: 'var(--text-main)', fontWeight: '500' }}>{currentPage} / {totalPages || 1}</span>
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

export default Products;