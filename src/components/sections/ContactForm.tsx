import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { contact } from '../../data/content';
import { EASE } from '../../lib/motion';
import { AlertCircle, Info } from '../ui/Icons';
import { PillButton } from '../ui/PillButton';

type Values = { name: string; contact: string; message: string };
type FieldName = keyof Values;
type Errors = Partial<Record<FieldName, string>>;

const FIELDS: FieldName[] = ['name', 'contact', 'message'];
const EMPTY: Values = { name: '', contact: '', message: '' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// @username yoki t.me/username (Telegram: 5–32 belgi, harf bilan boshlanadi)
const TELEGRAM_RE = /^(?:@|(?:https?:\/\/)?t\.me\/)[a-zA-Z][a-zA-Z0-9_]{4,31}$/;

const { errors: messages } = contact.form;

function validate(values: Values): Errors {
  const errors: Errors = {};
  const name = values.name.trim();
  const reach = values.contact.trim();
  const message = values.message.trim();

  if (!name) errors.name = messages.nameRequired;
  else if (name.length < 2) errors.name = messages.nameShort;

  if (!reach) errors.contact = messages.contactRequired;
  else if (!EMAIL_RE.test(reach) && !TELEGRAM_RE.test(reach)) errors.contact = messages.contactInvalid;

  if (!message) errors.message = messages.messageRequired;
  else if (message.length < 10) errors.message = messages.messageShort;

  return errors;
}

/**
 * TODO: o'zgartiring — backend hali ulanmagan. Bu yerga API so'rovini (masalan, fetch('/api/contact'))
 * yoki Telegram bot integratsiyasini qo'shing. Hozircha forma hech qayerga yuborilmaydi.
 */
async function submitMessage(_values: Values): Promise<void> {
  return Promise.resolve();
}

type FieldProps = {
  id: string;
  name: FieldName;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  multiline?: boolean;
  autoComplete?: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: () => void;
  inputRef: (el: HTMLInputElement | HTMLTextAreaElement | null) => void;
};

function Field({ id, name, label, placeholder, value, error, multiline, autoComplete, onChange, onBlur, inputRef }: FieldProps) {
  const errorId = `${id}-xato`;
  const shared = {
    id,
    name,
    value,
    placeholder,
    onChange,
    onBlur,
    required: true,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    // .field: chegara muted (kartaga nisbatan ≥ 4.5:1), hover — text, focus — accent-2-ink + halqa,
    // xato — danger (aria-invalid orqali)
    className: 'field mt-2',
  };

  return (
    <div>
      <label htmlFor={id} className="text-small font-medium text-text">
        {label}
        <span aria-hidden="true" className="text-accent-ink">
          {' '}
          *
        </span>
      </label>
      {multiline ? (
        <textarea {...shared} ref={inputRef} rows={5} />
      ) : (
        <input {...shared} ref={inputRef} type="text" autoComplete={autoComplete} />
      )}
      {error && (
        <p id={errorId} className="text-small mt-2 flex items-start gap-1.5 text-danger">
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

/** Aloqa formasi: validatsiya, xato xulosasi, demo izohi va muvaffaqiyat holati (karta BentoCard ichida) */
export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const refs = useRef<Partial<Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  // Muvaffaqiyat sarlavhasi paydo bo'lganda fokusni unga ko'chiramiz (ekran o'quvchilar uchun)
  const focusOnMount = useCallback((el: HTMLHeadingElement | null) => el?.focus(), []);

  const errors = validate(values);
  const visibleError = (field: FieldName) => (submitted || touched[field] ? errors[field] : undefined);
  const hasErrors = FIELDS.some((field) => errors[field]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name as FieldName]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const firstInvalid = FIELDS.find((field) => errors[field]);
    if (firstInvalid) {
      refs.current[firstInvalid]?.focus();
      return;
    }
    setStatus('sending');
    try {
      await submitMessage({
        name: values.name.trim(),
        contact: values.contact.trim(),
        message: values.message.trim(),
      });
      setStatus('success');
    } catch {
      // Yuborish muvaffaqiyatsiz: forma qiymatlari saqlanadi, xato xabari ko'rsatiladi, tugma qayta faollashadi
      setStatus('error');
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setTouched({});
    setSubmitted(false);
    setStatus('idle');
  };

  const { form } = contact;

  return (
    <div className="flex h-full flex-col">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <motion.div
            key="muvaffaqiyat"
            className="flex min-h-[26rem] flex-1 flex-col items-start justify-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <span
              aria-hidden="true"
              className="grid size-14 place-items-center rounded-full border border-border bg-surface-2 text-accent-2-ink"
            >
              <Info size={26} />
            </span>
            <h3 ref={focusOnMount} tabIndex={-1} data-focus-target className="text-h-project mt-6">
              {form.success.title}
            </h3>
            <p role="status" className="text-body-lg mt-3 max-w-[44ch] text-muted">
              {form.success.text}
            </p>
            <PillButton
              variant="outline"
              className="mt-8"
              onClick={() => {
                reset();
                window.requestAnimationFrame(() => refs.current.name?.focus());
              }}
            >
              {form.success.again}
            </PillButton>
          </motion.div>
        ) : (
          <motion.form
            key="forma"
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby={`${uid}-sarlavha`}
            aria-describedby={form.demoNote ? `${uid}-demo` : undefined}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 id={`${uid}-sarlavha`} className="text-h2-card">
                {form.title}
              </h3>
              <p className="label-mono text-muted">{form.requiredNote}</p>
            </div>

            {/* TODO: o'zgartiring — backend ulangach demoNote'ni content.ts dan olib tashlang */}
            {form.demoNote && (
              <p
                id={`${uid}-demo`}
                className="text-small flex items-start gap-2.5 rounded-(--r-tile) border border-muted bg-surface-2 px-4 py-3 text-text"
              >
                <Info size={18} className="mt-px shrink-0 text-accent-2-ink" />
                {form.demoNote}
              </p>
            )}

            {submitted && hasErrors && (
              <p
                role="alert"
                className="text-small flex items-start gap-2 rounded-(--r-tile) border border-danger px-4 py-3 text-danger"
              >
                <AlertCircle size={18} className="mt-px shrink-0" />
                {form.errorSummary}
              </p>
            )}

            <Field
              id={`${uid}-ism`}
              name="name"
              label={form.fields.name.label}
              placeholder={form.fields.name.placeholder}
              value={values.name}
              error={visibleError('name')}
              autoComplete="name"
              onChange={handleChange}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              inputRef={(el) => {
                refs.current.name = el;
              }}
            />
            <Field
              id={`${uid}-kontakt`}
              name="contact"
              label={form.fields.contact.label}
              placeholder={form.fields.contact.placeholder}
              value={values.contact}
              error={visibleError('contact')}
              autoComplete="email"
              onChange={handleChange}
              onBlur={() => setTouched((t) => ({ ...t, contact: true }))}
              inputRef={(el) => {
                refs.current.contact = el;
              }}
            />
            <Field
              id={`${uid}-xabar`}
              name="message"
              label={form.fields.message.label}
              placeholder={form.fields.message.placeholder}
              value={values.message}
              error={visibleError('message')}
              multiline
              onChange={handleChange}
              onBlur={() => setTouched((t) => ({ ...t, message: true }))}
              inputRef={(el) => {
                refs.current.message = el;
              }}
            />

            {status === 'error' && (
              <p
                role="alert"
                className="text-small flex items-start gap-2 rounded-(--r-tile) border border-danger px-4 py-3 text-danger"
              >
                <AlertCircle size={18} className="mt-px shrink-0" />
                {form.submitError}
              </p>
            )}

            <div>
              <PillButton type="submit" disabled={status === 'sending'} fullWidthMobile>
                {status === 'sending' ? form.sending : form.submit}
              </PillButton>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
