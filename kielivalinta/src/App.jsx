import React from 'react';
import { LanguageProvider } from './LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function App() {
  return (
    <LanguageProvider>
      <LanguageSelector />
    </LanguageProvider>
  );
}