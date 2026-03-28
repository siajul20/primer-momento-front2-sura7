import { menuData } from './data';
import MenuItem from './MenuItem';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>🌮 El Buen Sabor</h1>
        <p>Nuestro Menú Digital</p>
      </header>

      <main className="menu-container">
        {/* Aquí usamos el método .map() para renderizar dinámicamente */}
        {menuData.map((platillo) => (
          <MenuItem 
            key={platillo.id}
            nombre={platillo.nombrePlato}
            descripcion={platillo.descripcion}
            picante={platillo.nivelPicante}
            precio={platillo.precio}
            imagen={platillo.imagen}
          />
        ))}
      </main>
    </div>
  );
}

export default App;