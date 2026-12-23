declare module 'virtual:icons' {
  const icons: Record<string, { viewBox: string; body: string }>;
  export default icons;
}

declare module '*.md' {
  const html: string;
  export default html;
}
