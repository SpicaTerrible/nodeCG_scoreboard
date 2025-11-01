import { createGlobalStyle } from 'styled-components';

/**
 * Dashboard用のグローバルスタイル
 */
export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button {
    background-color: transparent;
    border: none;
    cursor: pointer;
    outline: none;
    padding: 0;
    appearance: none;
    color: inherit;
    font-size: inherit;
    text-transform: inherit;

    &:focus-visible {
      outline: revert;
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  input, select {
    padding: 0.5rem;
    font-size: 1rem;
    border: 1px solid #ccc;
    border-radius: 4px;
    color: #333;
    background: #fff;
    appearance: none;
    outline: none;

    &:focus {
      border-color: #1976d2;
      box-shadow: 0 0 0 2px rgba(25, 118, 210, 0.1);
    }
  }

  input[type="checkbox"],
  input[type="radio"] {
    width: 18px;
    height: 18px;
    margin-right: 8px;
    cursor: pointer;
    appearance: auto;
    accent-color: #1976d2;
  }

  label {
    font-weight: 500;
    margin-bottom: 0.25rem;
    display: inline-block;
  }
`;

/**
 * Graphics用のグローバルスタイル
 */
export const GraphicsGlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&family=Noto+Sans+JP:wght@400;700&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    overflow: hidden;
  }

  body {
    width: 1920px;
    height: 1080px;
    font-family: 'Montserrat', 'Noto Sans JP', sans-serif;
    background: transparent;
  }
`;