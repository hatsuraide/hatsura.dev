import { type FormEvent, useState } from 'react';
import { ButtonLink } from '../components/ButtonLink.tsx';
import { useToast } from '../components/Toast.tsx';
import { isValidEmail, MIN_MESSAGE_LENGTH, MIN_SUBJECT_LENGTH } from '../lib/contact.ts';
import { useLanguage, useSiteConfig } from '../lib/language.ts';

const emptyForm = { email: '', subject: '', message: '' };
type Field = keyof typeof emptyForm;

const isValid: Record<Field, (value: string) => boolean> = {
  email: isValidEmail,
  subject: value => value.length >= MIN_SUBJECT_LENGTH,
  message: value => value.length >= MIN_MESSAGE_LENGTH,
};
const fields = Object.keys(emptyForm) as Field[];

export function Contact() {
  const t = useLanguage().t.contactPage;
  const { siteLinks } = useSiteConfig();
  const toast = useToast();

  const [form, setForm] = useState(emptyForm);
  // Fields that have been left or submitted, and so may show an error.
  const [touched, setTouched] = useState<Field[]>([]);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const firstInvalid = fields.find(field => !isValid[field](form[field]));
    if (firstInvalid) {
      setTouched(fields);
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/send-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      toast({ type: 'success', title: t.successTitle, description: t.successDesc });
      setForm(emptyForm);
      setTouched([]);
    } catch {
      toast({ type: 'error', title: t.errorTitle, description: t.errorDesc });
    } finally {
      setSubmitting(false);
    }
  }

  function control(field: Field, error: string) {
    const invalid = touched.includes(field) && !isValid[field](form[field]);
    return {
      error: invalid ? error : undefined,
      props: {
        id: field,
        name: field,
        value: form[field],
        'aria-required': true,
        'aria-invalid': invalid,
        'aria-describedby': invalid ? `${field}-error` : undefined,
        onChange: (event: { target: { value: string } }) => {
          const { value } = event.target;
          setForm(current => ({ ...current, [field]: value }));
        },
        onBlur: () => {
          if (form[field]) setTouched(current => [...current, field]);
        },
      },
    };
  }

  const email = control('email', t.emailRequired);
  const subject = control('subject', t.subjectRequired);
  const message = control('message', t.messageRequired);

  return (
    <div className='flex flex-col items-center justify-center py-10 px-4'>
      <h1 className='text-3xl font-bold mb-9'>{t.title}</h1>

      <div className='flex items-center mt-6'>
        <ButtonLink
          to={siteLinks['discord-account']}
          label={t.discord}
          icon='simple-icons:discord'
          outline
          newTab
        />
        <ButtonLink
          to='mailto:info@hatsura.dev'
          label={t.mail}
          icon='line-md:email'
          outline
          newTab
        />
      </div>

      <div className='w-full max-w-2xl mt-6'>
        <form noValidate onSubmit={onSubmit} className='p-8'>
          <FormField id='email' label={t.emailLabel} error={email.error}>
            <input
              {...email.props}
              type='email'
              autoComplete='email'
              placeholder={t.emailPlaceholder}
              className='field text-base/5 md:text-sm'
            />
          </FormField>

          <FormField id='subject' label={t.subjectLabel} error={subject.error}>
            <input
              {...subject.props}
              type='text'
              autoComplete='off'
              placeholder={t.subjectPlaceholder}
              className='field text-base'
            />
          </FormField>

          <FormField id='message' label={t.messageLabel} error={message.error}>
            <textarea
              {...message.props}
              rows={8}
              placeholder={t.messagePlaceholder}
              className='field text-base/5 md:text-sm'
            />
          </FormField>

          <div className='flex justify-end mt-10'>
            <button
              type='submit'
              disabled={submitting}
              className='green-button rounded-md disabled:opacity-75 disabled:cursor-not-allowed'
            >
              {t.sendButton}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

type FormFieldProps = { id: Field; label: string; error?: string; children: React.ReactNode };

function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className='text-sm mb-8'>
      <label
        htmlFor={id}
        className="block w-fit font-medium text-slate-200 after:content-['*'] after:ms-0.5 after:text-red-400"
      >
        {label}
      </label>
      <div className='mt-1 flex'>{children}</div>
      {error && (
        <div id={`${id}-error`} className='mt-2 text-red-400'>
          {error}
        </div>
      )}
    </div>
  );
}
