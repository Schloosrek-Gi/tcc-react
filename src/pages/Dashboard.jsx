import React from 'react';

function Dashboard() {
  // Dados simulados direto no código (Mock de dados em formato JSON)
  const materias = [
    { id: 1, nome: 'Desenvolvimento de Sistemas', tipo: 'Técnica', resumos: 4 },
    { id: 2, nome: 'Banco de Dados (SQL)', tipo: 'Técnica', resumos: 2 },
    { id: 3, nome: 'Filosofia e Sociologia', tipo: 'Comum', resumos: 3 },
    { id: 4, nome: 'Química e Biologia', tipo: 'Comum', resumos: 1 }
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>Meu Painel de Matérias</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {materias.map((materia) => (
          <div key={materia.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', background: '#f9f9f9', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <span style={{ fontSize: '12px', background: materia.tipo === 'Técnica' ? '#3498db' : '#2ecc71', color: '#fff', padding: '3px 8px', borderRadius: '10px', fontWeight: 'bold' }}>
              {materia.tipo}
            </span>
            <h3 style={{ margin: '10px 0 5px 0', color: '#333' }}>{materia.nome}</h3>
            <p style={{ margin: 0, color: '#7f8c8d', fontSize: '14px' }}>Resumos criados: <strong>{materia.resumos}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;