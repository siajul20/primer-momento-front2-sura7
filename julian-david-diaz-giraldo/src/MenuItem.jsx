// src/MenuItem.jsx
function MenuItem({ nombre, descripcion, picante, precio }) {
  return (
    <div className="card-platillo" style={{ 
      border: '2px solid #2c3e50', 
      margin: '15px', 
      padding: '20px', 
      borderRadius: '12px', 
      textAlign: 'center',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
    }}>
      <h3 style={{ color: '#c0392b', marginBottom: '10px' }}>{nombre}</h3>
      <p style={{ fontStyle: 'italic', color: '#555' }}>{descripcion}</p>
      <hr style={{ border: '0.5px solid #eee', margin: '10px 0' }} />
      <p><strong>Nivel de picante:</strong> {picante}</p>
      <p style={{ 
        color: '#27ae60', 
        fontWeight: 'bold', 
        fontSize: '1.3rem',
        marginTop: '10px' 
      }}>
        ${precio.toLocaleString()}
      </p>
    </div>
  );
}

export default MenuItem;