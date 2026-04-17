import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ConfigProvider, theme } from 'antd'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm, // or defaultAlgorithm
        token: {
          colorPrimary: '#C8F73A',
          borderRadius: 8,
          fontFamily: 'Inter, sans-serif',
        },
      }}
    >
    <App />
    </ConfigProvider>
  </StrictMode>,
)
