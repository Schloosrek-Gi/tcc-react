import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#2c3e50', fontSize: '32px' }}>Organize seus Estudos de Forma Inteligente</h1>
      <p style={{ color: '#7f8c8d', fontSize: '18px', maxWidth: '600px', margin: '20px auto' }}>
        Esta é a plataforma ideal para gerenciar seus resumos, matérias técnicas e revisões direto pelo celular ou computador.
      </p>
      <Link to="/dashboard">
        <button style={{ background: '#e74c3c', color: '#fff', border: 'none', padding: '12px 24px', fontSize: '16px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
          Acessar Meu Painel
        </button>
      </Link>
    </div>
  );
}

export default Home;