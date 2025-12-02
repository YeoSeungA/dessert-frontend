import React, { useEffect, useState } from 'react';
import type { Dessert } from '../../../types/dessert';
import { fetchAllDesserts } from '../api/dessertsApi';

export const DessertList: React.FC = () => {
  const [desserts, setDesserts] = useState<Dessert[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const getDesserts = async () => {
      setLoading(true);
      const data = await fetchAllDesserts();
      setDesserts(data);
      setLoading(false);
    };

    getDesserts();
  }, []);

  if (loading) {
    return <div>로딩 중...</div>;
  }

  return (
    <div>
      <h3>🍰 디저트 목록</h3>
      {desserts.length === 0 ? (
        <p>디저트가 없습니다.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {desserts.map((dessert) => (
            <li key={dessert.id} style={{ border: '1px solid #eee', margin: '10px 0', padding: '10px' }}>
              <strong>{dessert.name}</strong> ({dessert.price.toLocaleString()}원)
              <p>{dessert.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};