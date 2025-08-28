import React, { useContext } from 'react';
import { LanguageContext } from './LanguageContext';

export default function LanguageSelector() {
  const { state, dispatch, translations } = useContext(LanguageContext);
  const t = translations[state.language];

  return (
    <div>
      <h1>{t.title}</h1>
      <label>
        {t.label}
        <select
          value={state.language}
          onChange={(e) =>
            dispatch({ type: 'SET_LANGUAGE', value: e.target.value })
          }
        >
          <option value="fi">Suomi</option>
          <option value="en">English</option>
          <option value="sv">Svenska</option>
        </select>
      </label>
      <p>
        {t.current} {state.language}
      </p>
    </div>
  );
}