import { ButtonLink } from '../components/ButtonLink.tsx';

export function NotFound() {
  return (
    <div className='flex flex-col items-center justify-center gap-30 pt-20'>
      <h1 className='font-bold heading-title'>Only you and the void are here...</h1>
      <div className='flex items-center gap-2 mt-10'>
        <ButtonLink to='/' label='Return Home' outline />
      </div>
    </div>
  );
}
