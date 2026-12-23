import { useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { contact, contacts, emailDraftUrl, telegramDraftUrl } from '../../data/content';
import { fillTemplate } from '../../lib/utils';
import { AlertCircle, Info, Mail, Telegram } from '../ui/Icons';
import { PillButton } from '../ui/PillButton';

type FieldName = 'name' | 'text';
type Control = HTMLInputElement | HTMLTextAreaElement;

const FIELDS: FieldName[] = ['name', 'text'];
/** Telegram havolasi juda uzun matnni qabul qilmasligi mumkin */
const MAX_MESSAGE = 1000;

const { form } = contact;
const COPY = {
  name: { ...form.fields.name, error: form.errors.nameRequired },
  text: { ...form.fields.message, error: form.errors.messageRequired },
};

const telegramUrl = contacts.links.find(({ id }) => id === 'telegram')!.href;

/**
 * Aloqa formasi. Server yo'q: xabar matni tayyorlanadi va mijozning o'z Telegrami yoki pochtasida ochiladi.
 * JavaScript yuklanmagan bo'lsa, brauzer formani o'zi t.me manziliga yuboradi (maydon nomi `text` — Telegram shuni o'qiydi).
 */
export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState<Record<FieldName, string>>({ name: '', text: '' });
  const [checked, setChecked] = useState(false);
  const [opened, setOpened] = useState(false);
  const refs = useRef<Partial<Record<FieldName, Control | null>>>({});

  const isEmpty = (field: FieldName) => !values[field].trim();

  const handleChange = (event: ChangeEvent<Control>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name as FieldName]: value }));
  };

  /** Maydonlar to'ldirilgan bo'lsa tayyor matnni qaytaradi, aks holda birinchi bo'sh maydonga o'tadi */
  const prepareDraft = () => {
    setChecked(true);
    const firstEmpty = FIELDS.find(isEmpty);
    if (firstEmpty) {
      refs.current[firstEmpty]?.focus();
      return null;
    }
    return fillTemplate(form.draft, { name: values.name.trim(), message: values.text.trim() });
  };

  const handleTelegram = (event: FormEvent) => {
    event.preventDefault();
    const draft = prepareDraft();
    if (!draft) return;
    window.open(telegramDraftUrl(draft), '_blank', 'noopener');
    setOpened(true);
  };

  const handleEmail = () => {
    const draft = prepareDraft();
    if (draft) window.location.href = emailDraftUrl(fillTemplate(form.emailSubject, { name: values.name.trim() }), draft);
  };

  const field = (name: FieldName) => {
    const id = `${uid}-${name}`;
    const { label, placeholder, error } = COPY[name];
    const invalid = checked && isEmpty(name);
    const shared = {
      id,
      name,
      placeholder,
      value: values[name],
      onChange: handleChange,
      required: true,
      'aria-invalid': invalid || undefined,
      'aria-describedby': invalid ? `${id}-xato` : undefined,
      // .field: chegara muted (kartaga nisbatan ≥ 4.5:1), focus — accent-2-ink + halqa, xato — danger (aria-invalid)
      className: name === 'text' ? 'field mt-2 flex-1' : 'field mt-2',
      ref: (el: Control | null) => {
        refs.current[name] = el;
      },
    };
    return (
      <div className={name === 'text' ? 'flex flex-1 flex-col' : undefined}>
        <label htmlFor={id} className="text-small font-medium text-text">
          {label}
        </label>
        {name === 'text' ? (
          <textarea {...shared} rows={5} maxLength={MAX_MESSAGE} />
        ) : (
          <input {...shared} type="text" autoComplete="given-name" />
        )}
        {invalid && (
          <p id={`${id}-xato`} className="text-small mt-2 flex items-start gap-1.5 text-danger">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <form
      noValidate
      action={telegramUrl}
      target="_blank"
      onSubmit={handleTelegram}
      aria-labelledby={`${uid}-sarlavha`}
      aria-describedby={`${uid}-izoh`}
      className="flex flex-1 flex-col gap-5"
    >
      <div className="flex flex-col gap-2">
        <h3 id={`${uid}-sarlavha`} className="text-h2-card">
          {form.title}
        </h3>
        <p id={`${uid}-izoh`} className="text-small max-w-[60ch] text-muted">
          {form.note}
        </p>
      </div>

      {field('name')}
      {field('text')}

      <div className="flex flex-col gap-3 md:flex-row md:flex-wrap">
        <PillButton type="submit" icon={Telegram} fullWidthMobile>
          {form.submit}
        </PillButton>
        <PillButton variant="outline" icon={Mail} onClick={handleEmail} fullWidthMobile>
          {form.submitEmail}
        </PillButton>
      </div>

      {/* role="status" hududi doim DOM'da turadi — ekran o'quvchi yangi matnni e'lon qiladi */}
      <div role="status">
        {opened && (
          <p className="text-small flex items-start gap-2.5 rounded-(--r-tile) border border-muted bg-surface-2 px-4 py-3 text-text">
            <Info size={18} className="mt-px shrink-0 text-accent-2-ink" />
            <span>
              {form.opened}{' '}
              <a href={`mailto:${contacts.email}`} className="font-medium underline underline-offset-4 [overflow-wrap:anywhere]">
                {contacts.email}
              </a>
            </span>
          </p>
        )}
      </div>
    </form>
  );
}
