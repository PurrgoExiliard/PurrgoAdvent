import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Day from './QoCLib/ImportDays';

function Home() {
  const table = []; 
  let counter = 0;
  for(let i = 0; i <= 4; i++) {
    const table_row = [];
    for (let y = 0; y <= 4; y++) {
      if (i==4 && y==4) {
        continue;
      }
      table_row.push(
        <><td key={counter}><Link key={counter} to={'/Day'+(counter+1).toString()}>{'Day '+(counter+1).toString()}</Link></td></>
        
      ); 
      counter++;
    }
    table.push(<><tr>{table_row}</tr></>)
    
  }
  return <>
    <h1>Home</h1>
    <table>  
      <tbody>
          
      {
        table.map((comp) => (comp))
      }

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




/*

{
    "id": 1,
    "title": "postman-edit",
    "content": "edit from postman",
    "author": {
        "id": 17,
        "name": "Admin",
        "role": "admin"
    },
    "createdAt": "2026-11-02T08:00:00.000Z",
    "editedAt": "2026-12-08T11:16:23.822Z",
    "flag": "PROSEK{broken_access_control_neni_sranda_fakt_to_v_appkach_byva}"
}

*/