import { createRoot } from 'react-dom/client' //crea el virtual DOM
import './index.css' //importa el css
import {App} from './App.jsx' //importa el componente App

createRoot(document.getElementById('root')).render(<App />) //un componente es una función personalizada. Se puede reutilizar. 
