import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from '@components/App'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { NoteView } from './components/NoteView'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.VITE_BASE_PATH}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/konspekt/*" element={<NoteView />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)


/*
  Если basename вообще убрать, то будет что-то добавляться?
  Если basename / и path /, то будет добавляться второй / ?
*/


// Вот так работает главная страница
// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <BrowserRouter>
//       <Routes>
//         <Route path="/workbook" element={<App />} />
//         <Route path="/workbook/notes/*" element={<NoteView />} />
//       </Routes>
//     </BrowserRouter>
//   </StrictMode>,
// )

