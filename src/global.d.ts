// Global ambient type declarations for offline development without node_modules

declare namespace React {
  export interface SyntheticEvent<T = Element, E = Event> {
    preventDefault(): void;
    stopPropagation(): void;
    target: any;
    currentTarget: any;
  }
  export interface ChangeEvent<T = Element> extends SyntheticEvent<T> {
    target: T & { name: string; value: string };
  }
  export interface FormEvent<T = Element> extends SyntheticEvent<T> {}
  export interface MouseEvent<T = Element> extends SyntheticEvent<T> {}
  export interface KeyboardEvent<T = Element> extends SyntheticEvent<T> {
    key: string;
  }
  export type FC<P = {}> = (props: P) => any;
  export type ReactNode = any;
  export type ComponentType<P = {}> = any;

  export function useState<T = any>(initialState?: any): [T, (action: any) => void];
  export function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  export function createContext<T = any>(defaultValue?: T): any;
  export function useContext<T = any>(context: any): T;
  export function useRef<T = any>(initialValue?: T): { current: T };
  export function useMemo<T = any>(factory: () => T, deps?: any[]): T;
  export function useCallback<T extends (...args: any[]) => any>(callback: T, deps?: any[]): T;

  export const Fragment: any;
  export const StrictMode: any;
}

declare module 'react' {
  export type FC<P = {}> = React.FC<P>;
  export type ReactNode = React.ReactNode;
  export type ComponentType<P = {}> = React.ComponentType<P>;
  export type ChangeEvent<T = any> = React.ChangeEvent<T>;
  export type FormEvent<T = any> = React.FormEvent<T>;
  export type MouseEvent<T = any> = React.MouseEvent<T>;
  export type KeyboardEvent<T = any> = React.KeyboardEvent<T>;

  export function useState<T = any>(initialState?: any): [T, (action: any) => void];
  export function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  export function createContext<T = any>(defaultValue?: T): any;
  export function useContext<T = any>(context: any): T;
  export function useRef<T = any>(initialValue?: T): { current: T };
  export function useMemo<T = any>(factory: () => T, deps?: any[]): T;
  export function useCallback<T extends (...args: any[]) => any>(callback: T, deps?: any[]): T;

  export const Fragment: any;
  export const StrictMode: any;
  const React: any;
  export default React;
}

declare module 'react/jsx-runtime' {
  export const jsx: any;
  export const jsxs: any;
  export const Fragment: any;
}

declare module 'react-dom' {
  export function render(element: any, container: any): void;
  const ReactDOM: any;
  export default ReactDOM;
}

declare module 'react-dom/client' {
  export function createRoot(container: any): {
    render(children: any): void;
    unmount(): void;
  };
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
  interface Element extends Record<string, any> {}
  interface ElementClass {
    render(): any;
  }
}
