declare module 'react-syntax-highlighter' {
  import * as React from 'react';

  export interface SyntaxHighlighterProps {
    language?: string;
    // Replace 'any' with a record of CSS properties
    style?: { [key: string]: React.CSSProperties };
    children?: React.ReactNode;
    customStyle?: React.CSSProperties;
    codeTagProps?: React.HTMLAttributes<HTMLElement>;
    useInlineStyles?: boolean;
    showLineNumbers?: boolean;
    startingLineNumber?: number;
    lineNumberStyle?: React.CSSProperties | ((lineNumber: number) => React.CSSProperties);
    wrapLines?: boolean;
    // Use 'unknown' instead of 'any' for extra props
    [key: string]: unknown;
  }

  export const Prism: React.FC<SyntaxHighlighterProps>;
  export const Light: React.FC<SyntaxHighlighterProps>;
}

declare module 'react-syntax-highlighter/dist/esm/styles/prism' {
  import { CSSProperties } from 'react';
  
  // Define a type for the theme object
  type PrismTheme = { [key: string]: CSSProperties };

  export const vscDarkPlus: PrismTheme;
  export const dracula: PrismTheme;
  export const atomDark: PrismTheme;
  
  const defaultTheme: PrismTheme;
  export default defaultTheme;
}