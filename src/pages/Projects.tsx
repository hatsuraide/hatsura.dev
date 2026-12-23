import type { ReactNode } from 'react';
import { ButtonLink } from '../components/ButtonLink.tsx';
import { Icon } from '../components/Icon.tsx';
import { useLanguage, useSiteConfig } from '../lib/language.ts';

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className='mb-16'>
      <h2 className='text-3xl font-bold mb-6'>{title}</h2>
      {children}
    </section>
  );
}

type ListItemProps = { url: string; title: string; description: string; media: ReactNode };

function ListItem({ url, title, description, media }: ListItemProps) {
  return (
    <a href={url} target='_blank' rel='noopener noreferrer' className='list-item'>
      <div className='flex items-center gap-4'>
        {media}
        <div className='flex-grow'>
          <h3 className='font-semibold text-lg'>{title}</h3>
          <p className='text-sm text-gray-400'>{description}</p>
        </div>
        <Icon name='heroicons:arrow-right' className='size-5' />
      </div>
    </a>
  );
}

const badgeColors: Record<string, string> = {
  Released: 'bg-pixel-green/10 text-pixel-green',
  Abandoned: 'bg-red-400/10 text-red-400',
};

type Game = ReturnType<typeof useSiteConfig>['games'][number];

function GameCard({ game }: { game: Game }) {
  return (
    <div className='game-card'>
      <div className='w-full p-4 pt-2 sm:p-6'>
        <div className='flex items-center justify-between'>
          <img
            src={game.logo}
            alt='Game Logo'
            width={48}
            height={48}
            loading='lazy'
            ref={img => {
              // The image may have failed before hydration, when no error handler was attached yet.
              if (img?.complete && img.naturalWidth === 0) img.src = '/cancel.svg';
            }}
            onError={event => {
              const img = event.currentTarget;
              if (!img.src.endsWith('/cancel.svg')) img.src = '/cancel.svg';
            }}
          />
          <span
            className={`inline-flex items-center text-[10px]/3 px-1.5 py-1 rounded-sm font-semibold ${
              badgeColors[game.status] ?? 'bg-yellow-400/10 text-yellow-400'
            }`}
          >
            {game.status}
          </span>
        </div>

        <h2>{game.title}</h2>
        <p>{game.description}</p>

        <hr className='my-3 border-slate-800' />
        <div className='flex gap-4 mt-2'>
          {game.url?.map(link => (
            <a
              key={link.url}
              href={link.url}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center gap-2'
            >
              <Icon name={link.logo} className='text-lg' />
              <span className='text-sm'>{link.host}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const t = useLanguage().t.projectsPage;
  const { siteLinks, projects, hosted, games, teams } = useSiteConfig();

  return (
    <div className='flex flex-col items-center justify-center gap-8 pt-8 pb-12'>
      <h1 className='home-title'>{t.title}</h1>

      <div className='flex items-center mt-6'>
        <ButtonLink
          to={siteLinks.github}
          label={t.github}
          icon='simple-icons:github'
          outline
          newTab
        />
        <ButtonLink
          to={siteLinks['status-page']}
          label={t.status}
          icon='simple-icons:statuspage'
          newTab
        />
      </div>

      <div className='w-full max-w-5xl px-4 mt-10'>
        <div className='flex flex-wrap justify-center gap-3 mb-12'>
          <ButtonLink to='#projects' label={t.myProjects} />
          <ButtonLink to='#hosted' label={t.hostedServices} />
          <ButtonLink to='#games' label={t.games} />
          <ButtonLink to='#teams' label={t.teams} />
        </div>

        <Section id='projects' title={t.myProjects}>
          <div className='space-y-3'>
            {projects.map(({ icon, ...project }) => (
              <ListItem
                key={project.url}
                {...project}
                media={<Icon name={icon} className='size-6' />}
              />
            ))}
          </div>
        </Section>

        <Section id='hosted' title={t.hostedServices}>
          <div className='space-y-3'>
            {hosted.map(({ icon, ...service }) => (
              <ListItem
                key={service.url}
                {...service}
                media={<Icon name={icon} className='size-6' />}
              />
            ))}
          </div>
        </Section>

        <Section id='games' title={t.games}>
          <div className='games-grid'>
            {games.map(game => (
              <GameCard key={game.title} game={game} />
            ))}
          </div>
        </Section>

        <Section id='teams' title={t.teams}>
          <div className='space-y-3'>
            {teams.map(({ logo, ...team }) => (
              <ListItem
                key={team.url}
                {...team}
                media={
                  <img
                    src={logo}
                    alt={team.title}
                    width={32}
                    height={32}
                    loading='lazy'
                    className='w-8 h-8 object-contain flex-shrink-0'
                  />
                }
              />
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
