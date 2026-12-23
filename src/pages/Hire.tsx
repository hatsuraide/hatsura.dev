import en from '../content/hire.md';
import ja from '../content/hire.ja.md';
import { useLanguage } from '../lib/language.ts';

const content = { en, ja };

export function Hire() {
  const { lang } = useLanguage();
  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: rendered at build time from src/content
    <div className='prose' dangerouslySetInnerHTML={{ __html: content[lang] }} />
  );
}
