import { useEffect, useState } from "react";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 5;

    useEffect(() => {
        // dummyjson'dan barcha mahsulotlarni tortamiz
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

    // Pagination hisob-kitobi
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

    const totalPages = Math.ceil(products.length / productsPerPage);

    if (loading) {
        return <div style={{ color: '#f8fafc', padding: '20px', textAlign: 'center' }}>Yuklanmoqda...</div>;
    }

    return (
        <div className="products_page" style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>

            {/* Mahsulotlar ro'yxati */}
            <div className="products_list" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentProducts.map((product) => (
                    <div
                        key={product.id}
                        style={{
                            background: '#161920',
                            padding: '15px',
                            borderRadius: '8px',
                            border: '1px solid #1e2330',
                            color: '#f8fafc',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '15px'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: 1 }}>
                            {/* Mahsulot rasmi */}
                            <img
                                src={product.thumbnail || product.images[0]}
                                alt={product.title}
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '8px',
                                    objectFit: 'cover',
                                    background: '#0f1115',
                                    border: '1px solid #1e2330'
                                }}
                            />
                            <div>
                                {/* Mahsulot nomi */}
                                <h3 style={{ margin: '0 0 5px 0', fontSize: '16px', fontWeight: '600' }}>
                                    {product.title}
                                </h3>
                                {/* Qisqa tavsifi */}
                                <p style={{ margin: '0', fontSize: '13px', color: '#94a3b8', display: '-webkit-box', WebkitLineClamp: '1', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                    {product.description}
                                </p>
                            </div>
                        </div>

                        {/* Mahsulot narxi va reytingi */}
                        <div style={{ textAlign: 'right', minWidth: '80px' }}>
                            <span style={{ color: 'orange', fontWeight: '700', fontSize: '16px', display: 'block' }}>
                                ${product.price}
                            </span>
                            <span style={{ fontSize: '12px', color: '#64748b' }}>
                                ⭐ {product.rating}
                            </span>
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

export default Products;