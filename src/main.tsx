import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Sidebar from './components/Sidebar.tsx'
import MemoirBoard from './components/MemoirBoard.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <div className="flex w-screen">
          <Sidebar/>
          <MemoirBoard/>
      </div>
  </StrictMode>,
)
