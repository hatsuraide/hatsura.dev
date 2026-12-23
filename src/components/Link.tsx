import type { AnchorHTMLAttributes } from 'react';
import { Link as RouterLink } from 'react-router';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

const focus = 'rounded-md outline-green-500/25 focus-visible:outline-3';

/** Client-side link for site paths and "#anchors", plain <a> for everything else. */
export function Link({ to, className = '', ...props }: Props) {
  const rel = props.target === '_blank' ? 'noopener noreferrer' : undefined;
  const shared = { rel, className: `${focus} ${className}`, ...props };
  return /^[/#]/.test(to) ? <RouterLink to={to} {...shared} /> : <a href={to} {...shared} />;
}
