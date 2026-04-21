import { useRoutes } from 'react-router'
import routes from '~react-pages'
import Nav from './components/Nav';

import './App.css'

function App() {
  const element = useRoutes(routes);
  console.log('Detected Routes:', routes);
  return(
    <div style={{backgroundColor: "#f8f5f0"}}>
      <Nav/>
    <main className={"mx-5"}>
      {element}
    </main>
    </div>
  )
}

export default App
