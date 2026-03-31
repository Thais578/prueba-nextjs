'use client';

import { useState, useEffect } from 'react';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function PostsPage() {
  const [userId, setUserId] = useState(''); // valor del input
  const [debouncedUserId, setDebouncedUserId] = useState(userId); // valor con debounce

  // Efecto para aplicar debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedUserId(userId); // actualiza el valor filtrado después de 500ms
    }, 500);

    return () => clearTimeout(timer); // limpia el timer si cambia el input
  }, [userId]);

  // SWR con URL que depende del valor debounced
  const { data: posts, error, isLoading } = useSWR(
    debouncedUserId
      ? `https://jsonplaceholder.typicode.com/posts?userId=${debouncedUserId}`
      : 'https://jsonplaceholder.typicode.com/posts',
    fetcher
  );

  if (isLoading) return <p>Cargando posts...</p>;
  if (error) return <p>Error al cargar los posts</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Posts</h1>

      {/* Input para filtrar por userId */}
      <input
        type="number"
        placeholder="Filtrar por userId"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        style={{ marginBottom: '20px', padding: '5px' }}
      />

      <ul>
        {posts.map((post: any) => (
          <li key={post.id} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}