import './App.css'
import MeuComponente from './components/MeuComponente'
import Title from './components/Title';

function App() {
  //4
  const n = 10;

   // 5-classes dinâmicas 
  const redTitle = false;

  return (
    <div className="App"> 
    {/* Css Global fica no Index.css */}
    <h1>Css no React</h1>

   <MeuComponente/>
  {/* 3- CSS Inline - Na linha */}
   <p style ={{color: "blue", padding: "25", borderTop: "1px solid black"}}> 
    Este paragrafo foi estilizado com CSS Inline!
   </p>

     {/* 4- CSS Inline dinamico*/}
     {/*Operar Ternário - condição? Valor Verdadeiro: Valor falso */}
     <h2 style={n > 10 ? {color:"purple"} : {color: "red"}}>
      CSS Dinâmico 
     </h2>

     {/* 5 - Classes */}
     <h2 className={redTitle ? "red-title" : "title"}>
      Usando Classes Dinâmicas no css Externo
     </h2>

     {/*6 - CSS modulos */}
     <Title/>

    </div>
  )
}

export default App