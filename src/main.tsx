import React from 'react'
import ReactDOM from 'react-dom/client'
// 💡 App.tsx가 app 폴더로 이동했으므로 경로를 수정합니다.
import App from './app/App.tsx' 
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)