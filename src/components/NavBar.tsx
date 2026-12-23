import { useLanguage } from '../lib/language.ts';
import { Link } from './Link.tsx';

export function NavBar() {
  const { t, localePath } = useLanguage();
  return (
    <header>
      <nav>
        <div>
          <Link to={localePath('/')} className='cursor-default'>
            {t.name}
          </Link>
        </div>
        <ul>
          <li>
            <Link to={localePath('/hire')}>{t.nav.hire}</Link>
          </li>
          <li>
            <Link to={localePath('/contact')}>{t.nav.contact}</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
