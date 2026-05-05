'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import ProductCard from '../components/ProductCard/ProductCard';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([
  {
    id: 1,
    title: "PlayStation 5",
    description: "Consola de última generación con gráficos 4K, SSD ultrarrápido y control DualSense con retroalimentación háptica.",
    price: 499.99,
    thumbnail: "https://us-playstation.com/wp-content/uploads/2024/09/PS5-PRO-Hero-1.webp"
  },
  {
    id: 2,
    title: "iPhone 17 Pro Max",
    description: "El iPhone más avanzado con chip A19, cámara de 50MP, pantalla Super Retina XDR y batería de larga duración.",
    price: 1199.99,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWhNGAIKL-F35Z0JsKfKXJldMUmaZd7OWB2w&s"
  },
  {
    id: 3,
    title: "Nintendo Switch 2",
    description: "La nueva consola híbrida de Nintendo con pantalla más grande, mayor potencia gráfica y nuevos controles Joy-Con.",
    price: 449.99,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUhbEFIfoG9pgXsr3D_efEim9tiIc--krnLA&s"
  },
  {
    id: 4,
    title: "Teclado Razer BlackWidow V4",
    description: "Teclado mecánico gaming con switches Razer Green, iluminación RGB Chroma y construcción en aluminio.",
    price: 139.99,
    thumbnail: "https://m.media-amazon.com/images/I/815XJdl7fXL._AC_SL1500_.jpg"
  },
  {
    id: 5,
    title: "Samsung Galaxy A25 5G",
    description: "Smartphone 5G con pantalla Super AMOLED de 6.5\", cámara triple de 50MP y batería de 5000mAh.",
    price: 299.99,
    thumbnail: "https://samsung-bolivia.s3.amazonaws.com/product-family-item-image-image/original/product-family-item-image-image_Vkm60nRZoi1hMgdJfXWE.png"
  },
  {
    id: 6,
    title: "Parlante JBL Charge 5",
    description: "Altavoz Bluetooth portátil resistente al agua con sonido potente, bajos profundos y 20 horas de batería.",
    price: 179.99,
    thumbnail: "https://vidasmartbo.com/wp-content/uploads/2022/09/CHA5-LOGO.png"
  },
  {
    id: 7,
    title: "Televisor Samsung 4K QLED 55\"",
    description: "Smart TV QLED con resolución 4K, HDR10+, sistema Tizen y compatibilidad con Alexa y Google Assistant.",
    price: 799.99,
    thumbnail: "https://www.tibo.bo/tiendasbolivia/wp-content/uploads/2021/01/latin-qledtv-q60t-qn55q60tapxpa-black-Black-249925465_resultado.jpg"
  },
  {
    id: 8,
    title: "Samsung Galaxy S25 Ultra",
    description: "Flagship de Samsung con chip Snapdragon 8 Elite, pantalla Dynamic AMOLED 2X, S Pen integrado y cámara de 200MP.",
    price: 1299.99,
    thumbnail: "https://storage.comprasmartphone.com/smartphones/samsung-galaxy-s25-ultra.png"
  }
]);

  const navItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Productos', href: '#productos' },
  ];

  return (
    <>
      <Navbar title="🛍️ MiTienda" items={navItems} />
      <main className="main">
        <h2>Catálogo de Productos</h2>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              image={product.thumbnail}
              title={product.title}
              description={product.description}
              price={product.price}
            />
          ))}
        </div>
      </main>
    </>
  );
}