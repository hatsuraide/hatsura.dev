import { ButtonLink } from '../components/ButtonLink.tsx';
import { Link } from '../components/Link.tsx';
import { useLanguage, useSiteConfig } from '../lib/language.ts';

export function Home() {
  const { t, localePath } = useLanguage();
  const { siteLinks } = useSiteConfig();

  return (
    <div className='flex flex-col items-center justify-center min-h-[70vh] px-4 py-8'>
      <div id='header-box' className='w-full max-w-4xl'>
        <div className='intro-content'>
          <h1 className='text-5xl sm:text-6xl font-bold mb-4'>
            {t.greeting} <span className='text-pixel-green'>{t.name}</span>
          </h1>

          <p className='text-xl sm:text-2xl text-gray-400 mb-12'>{t.role}</p>

          <div className='text-base sm:text-lg text-gray-300 space-y-6 mb-12 max-w-xl'>
            <p>{t.intro1}</p>
            <p>
              {t.intro2}{' '}
              <Link to={localePath('/projects')} className='font-semibold'>
                {t.projects}
              </Link>
              , {t.intro3}{' '}
              <Link to={localePath('/projects#games')} className='font-semibold'>
                {t.games}
              </Link>{' '}
              {t.intro4}{' '}
              <Link to={localePath('/projects#teams')} className='font-semibold'>
                {t.teams}
              </Link>{' '}
              {t.intro5}
            </p>
          </div>

          <div className='flex flex-wrap gap-3'>
            <ButtonLink
              to={localePath('/projects')}
              label={t.projects}
              icon='heroicons:code-bracket'
            />
            <ButtonLink
              to={localePath('/projects#games')}
              label={t.games}
              icon='heroicons:puzzle-piece'
            />
            <ButtonLink to={localePath('/contact')} label={t.contact} icon='line-md:email' newTab />
            <ButtonLink
              to={siteLinks.github}
              label={t.github}
              icon='simple-icons:github'
              outline
              newTab
            />
          </div>
        </div>

        <div className='profile-picture'>
          <img
            src='/icons/pfp-200.webp'
            srcSet='/icons/pfp-200.webp 1x, /icons/pfp-400.webp 2x'
            alt='Hatsura'
            width={200}
            height={200}
          />
        </div>
      </div>
    </div>
  );
}
