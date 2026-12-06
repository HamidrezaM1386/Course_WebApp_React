import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MagicTranslateProvider } from '@magic-translate/react'

import '../style/index.css'
import App from './App.jsx'
import { LanguageProvider } from "../context/LanguageProvider"
import "react-loading-skeleton/dist/skeleton.css";
const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <MagicTranslateProvider
        apiKey="32a49b17-e4ba-48e0-bb5a-e1708a9cc91b"
        language="fa"
      >
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </MagicTranslateProvider>
    </QueryClientProvider>
  </StrictMode>,
)