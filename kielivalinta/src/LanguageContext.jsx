import React, { useReducer, createContext } from 'react';

const translations = {
  fi: {
    title: "Tervetuloa",
    label: "Valitse kieli:",
    current: "Nykyinen kieli:"
  },
  en: {
    title: "Welcome",
    label: "Select language:",
    current: "Current language:"
  },
  sv: {
    title: "Välkommen",
    label: "Välj språk:",
    current: "Aktuellt språk:"
  }
};

const initialState = {
  language: 'fi',
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return { ...state, language: action.value };
    default:
      throw new Error(`Tuntematon toiminto: ${action.type}`);
  }
}

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <LanguageContext.Provider value={{ state, dispatch, translations }}>
      {children}
    </LanguageContext.Provider>
  );
}