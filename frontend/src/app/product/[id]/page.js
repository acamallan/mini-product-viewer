'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '../../../lib/axios.js';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`).then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <img src={product.image} alt={product.title} className="w-200 h-100 object-cover" />
      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p className="text-lg">${product.price}</p>
      <p className="mt-2">{product.description}</p>
    </div>
  );
}
