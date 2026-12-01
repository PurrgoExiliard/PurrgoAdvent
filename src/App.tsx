import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Day from './QoCLib/ImportDays';

function Home() {
  return <>
    <h1>Home</h1>
    <table>  
      <tbody>
          
    {Day.map((_, index) => 
      {
                 
        return <><td key={index}><Link key={index} to={"/Day"+(index+1).toString()}>{"Day"+(index+1).toString()}</Link></td></>;
      }
      )}
      </tbody>
      </table>

  </>
}

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/Home" element={<Home/>}></Route>
        {Day.map((Component, index) => (<Route key={index} path={"/Day"+(index+1).toString()} element={<Component/>}></Route>))}
      </Routes>
    </BrowserRouter>
  )
}

export default App
