import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
      </header>
    
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#282c34',
        color: '#61dafb',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h1>¡Hola Mundo! 🚀</h1>
        <p>Mi primer React en producción</p>
        <small>Desplegado en Vercel</small>
      </div>
      
    </div>
    
  );
}

export default App;
