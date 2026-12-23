import { createContext, type ReactNode, useCallback, useContext, useRef, useState } from 'react';
import { Icon } from './Icon.tsx';

type Toast = { title: string; description: string; type: 'success' | 'error' };

const ToastContext = createContext<(toast: Toast) => void>(() => undefined);
export const useToast = () => useContext(ToastContext);

const styles = {
  success: { icon: 'heroicons:check-circle', text: 'text-pixel-green', bar: 'bg-pixel-green' },
  error: { icon: 'heroicons:exclamation-circle', text: 'text-red-400', bar: 'bg-red-400' },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<(Toast & { id: number })[]>([]);
  const nextId = useRef(0);

  const add = useCallback((toast: Toast) => {
    const id = nextId.current++;
    setToasts(list => [...list, { ...toast, id }]);
  }, []);
  const remove = (id: number) => setToasts(list => list.filter(toast => toast.id !== id));

  return (
    <ToastContext value={add}>
      {children}
      <div
        aria-live='polite'
        className='fixed right-4 bottom-4 z-100 flex flex-col gap-3 w-[calc(100%-2rem)] sm:w-96'
      >
        {toasts.map(({ id, title, description, type }) => (
          <div
            key={id}
            className='toast relative overflow-hidden bg-black rounded-lg ring ring-slate-800 p-4 flex items-start gap-2.5'
          >
            <Icon name={styles[type].icon} className={`size-5 ${styles[type].text}`} />
            <div className='flex-1 min-w-0'>
              <div className='text-sm font-medium text-white'>{title}</div>
              <div className='text-sm text-slate-400 mt-1'>{description}</div>
            </div>
            <button
              type='button'
              aria-label='Close'
              onClick={() => remove(id)}
              className='text-slate-400 hover:text-slate-200 cursor-pointer'
            >
              <Icon name='lucide:x' className='size-5' />
            </button>
            {/* The countdown bar also dismisses the toast; hovering pauses both. */}
            <div
              className={`toast-progress absolute inset-x-0 bottom-0 h-1 ${styles[type].bar}`}
              onAnimationEnd={() => remove(id)}
            />
          </div>
        ))}
      </div>
    </ToastContext>
  );
}
