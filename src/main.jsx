import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from './components/ui/provider.jsx'
import { LoadingProvider } from './context/loadingContext.jsx'
import { ConversationProvider } from './context/conversationContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider>
      <LoadingProvider>
        <ConversationProvider>
          <App />
        </ConversationProvider>
      </LoadingProvider>
    </Provider>
  </StrictMode>,
)