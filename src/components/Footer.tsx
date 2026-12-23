import { useEffect, useState } from 'react';
import { useLanguage, useSiteConfig } from '../lib/language.ts';
import { Link } from './Link.tsx';

export function Footer() {
  const { t, localePath, switchLanguageUrl } = useLanguage();
  const { siteLinks } = useSiteConfig();

  // The prerendered HTML holds the build year. Hydrate with that, then correct it.
  const [year, setYear] = useState(import.meta.env.VITE_BUILD_YEAR);
  useEffect(() => setYear(String(new Date().getFullYear())), []);

  return (
    <footer>
      <div className='flex justify-between items-center px-4 sm:px-6 md:px-8'>
        <div>
          © {year}{' '}
          <Link to={localePath('/')} className='cursor-default'>
            {t.name}
          </Link>
          . {t.footer.rights}.
        </div>
        <div className='flex gap-6'>
          <Link to={switchLanguageUrl}>{t.footer.switchLanguage}</Link>
          <Link to={siteLinks['discord-account']} target='_blank'>
            {t.footer.discord}
          </Link>
          <Link to={siteLinks.github} target='_blank'>
            {t.footer.github}
          </Link>
        </div>
      </div>
    </footer>
  );
}
