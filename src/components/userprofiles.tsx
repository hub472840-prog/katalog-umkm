import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

interface UserProfileProps {
  userId: number;
}

function UserProfile({ userId }: UserProfileProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loadedUserId, setLoadedUserId] = useState<number | null>(null);
  const loading = loadedUserId !== userId;

  useEffect(() => {
    let cancelled = false;
    console.log(`Fetching user data for userId: ${userId}`);
    // Simulasi fetching data dari API
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json() as Promise<User>;
      })
      .then(data => {
        if (!cancelled) {
          setUser(data);
          setLoadedUserId(userId);
        }
      })
      .catch(error => {
        console.error('Error fetching user:', error);
        if (!cancelled) {
          setUser(null);
          setLoadedUserId(userId);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [userId]); // Effect akan dijalankan ulang setiap kali userId berubah

  if (loading) return <p>Memuat data pengguna...</p>;
  if (!user) return <p>Pengguna tidak ditemukan.</p>;

  return (
    <div>
      <h2>Profil Pengguna</h2>
      <p>Nama: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

function App() {
  const [currentUserId, setCurrentUserId] = useState(1);

  return (
    <div>
      <h1>Aplikasi Profil Pengguna</h1>
      <UserProfile userId={currentUserId} />
      <button onClick={() => setCurrentUserId(prevId => prevId + 1)}>
        Lihat Pengguna Berikutnya
      </button>
    </div>
  );
}

export default App;