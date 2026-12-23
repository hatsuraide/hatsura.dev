import { Icon } from './Icon.tsx';
import { Link } from './Link.tsx';

type Props = {
  to: string;
  label: string;
  icon?: string;
  outline?: boolean;
  newTab?: boolean;
};

export function ButtonLink({ to, label, icon, outline, newTab }: Props) {
  return (
    <Link
      to={to}
      target={newTab ? '_blank' : undefined}
      className={`green-button ${outline ? 'ring ring-inset ring-green-500/50' : ''}`}
    >
      {icon && <Icon name={icon} className='size-5' />}
      <span className='truncate'>{label}</span>
    </Link>
  );
}
