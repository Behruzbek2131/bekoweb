import { useState, useEffect, useRef } from 'react';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5); // Boshida 5 ta
  const [loading, setLoading] = useState(false);
  
  // Eng tagidagi elementni belgilab olish uchun ref
  const loaderRef = useRef(null);

  useEffect(() => {
    fetch('https://dummyjson.com/users?limit=0')
      .then((res) => res.json())
      .then((data) => setUsers(data.users))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    // Agar element hali yaratilmagan bo'lsa yoki hamma user yuklangan bo'lsa, to'xtatamiz
    if (!loaderRef.current || users.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Agar eng tagidagi indikator ekranda ko'rinsa
        if (entries[0].isIntersecting && !loading && visibleCount < users.length) {
          setLoading(true);
          
          setTimeout(() => {
            setVisibleCount((prev) => prev + 5); // Yana 5 ta qo'shish
            setLoading(false);
          }, 400);
        }
      },
      { threshold: 1.0 } // Element to'liq ko'ringanda ishga tushadi
    );

    observer.observe(loaderRef.current);

    // Komponent o'chganda kuzatishni to'xtatish
    return () => observer.disconnect();
  }, [users, visibleCount, loading]);

  const displayedUsers = users.slice(0, visibleCount);

  return (
    <div className="users_page" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {displayedUsers.map((user) => (
        <div 
          key={user.id} 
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
            src={user.image} 
            alt={user.firstName} 
            style={{ width: '45px', height: '45px', borderRadius: '50%', background: '#0f1115', objectFit: 'cover' }} 
          />
          <div>
            <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '600' }}>
              {user.firstName} {user.lastName}
            </h4>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>
              {user.email}
            </p>
          </div>
        </div>
      ))}

      {/* MANA SHU DIV DETEKTOR VAZIFASINI BAJARADI. 
        Foydalanuvchi skrol qilib shunga yetib kelishi bilan avtomatik yangi userlar yuklanadi.
      */}
      <div ref={loaderRef} style={{ height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {loading && (
          <span style={{ color: 'orange', fontWeight: '600' }}>Yuklanmoqda...</span>
        )}
      </div>
    </div>
  );
};

export default Users;