import icons from 'virtual:icons';

/** Renders an Iconify icon by its "set:name", e.g. "heroicons:globe-alt". See vite-plugins.ts. */
export function Icon({ name, className = '' }: { name: string; className?: string }) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg
      aria-hidden='true'
      viewBox={icon.viewBox}
      width='1em'
      height='1em'
      className={`shrink-0 ${className}`}
      // biome-ignore lint/security/noDangerouslySetInnerHtml: icon bodies come from npm packages at build time
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}
