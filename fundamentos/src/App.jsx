import './App.css'

//2 - imagem em ASSETS
import city from './assets/city.jpg'

function App() {
  
  return (
   <div>
    <h1>Testando</h1>
    {/*trabalhando com imagens no React - Assets*/}
   <img src={city}  alt="image de assets" />
   </div>
  )
}

export default App
