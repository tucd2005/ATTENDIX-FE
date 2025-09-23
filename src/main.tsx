import './index.css'
import App from './App.tsx'
import { Provider } from 'react-redux';
import React from 'react';
import store from './common/store/store.ts'; 
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from './common/services/queryClient.ts';
import ReactDOM from "react-dom/client";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
        <ReactQueryDevtools initialIsOpen={false}/>
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>
)
