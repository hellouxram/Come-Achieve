import { useId, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { courses } from '../content/courses';
import { domains } from '../content/domains';
import { site } from '../content/site';
import {
  NOT_SURE,
  backgrounds,
  emptyEnquiry,
  fieldOrder,
  submitEnquiry,
  validateAll,
  validateField,
  type EnquiryField,
  type EnquiryValues,
  type FieldErrors,
} from '../lib/enquiry';
import { Icon } from './Icon';

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'unavailable';

function interestFromParam(id: string | null): string {
  if (!id) return '';
  return courses.find((c) => c.id === id)?.title ?? domains.find((d) => d.id === id)?.title ?? '';
}

export function EnquiryForm() {
  const uid = useId();
  const [params] = useSearchParams();
  const [values, setValues] = useState<EnquiryValues>(() => ({
    ...emptyEnquiry,
    interestedDomain: interestFromParam(params.get('interest')),
  }));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [startedAt] = useState(() => Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  const id = (f: EnquiryField) => `${uid}-${f}`;
  const busy = status === 'submitting';

  const update = (f: EnquiryField, v: string) => {
    setValues((prev) => ({ ...prev, [f]: v }));
    if (errors[f]) setErrors((prev) => ({ ...prev, [f]: undefined }));
  };
  const blur = (f: EnquiryField) => {
    if (!values[f] && f !== 'message') return;
    setErrors((prev) => ({ ...prev, [f]: validateField(f, values[f]) }));
  };
  const focusFirstError = (errs: FieldErrors) => {
    const first = fieldOrder.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus();
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const errs = validateAll(values);
    if (Object.keys(errs).length) {
      setErrors(errs);
      setStatus('idle');
      focusFirstError(errs);
      return;
    }
    setStatus('submitting');
    setServerMessage('');
    const result = await submitEnquiry(values, { website: honeypotRef.current?.value ?? '', startedAt });
    if (result.status === 'success') {
      setStatus('success');
      setValues(emptyEnquiry);
      setErrors({});
      requestAnimationFrame(() => successRef.current?.focus());
      return;
    }
    if (result.status === 'unavailable') {
      setStatus('unavailable');
      return;
    }
    setStatus('error');
    setServerMessage(result.message);
    if (result.fieldErrors) {
      setErrors(result.fieldErrors);
      focusFirstError(result.fieldErrors);
    }
  }

  if (status === 'success') {
    return (
      <div className="card form-success" role="status">
        <span className="form-success__icon"><Icon name="checkCircle" /></span>
        <h3 ref={successRef} tabIndex={-1}>Enquiry received</h3>
        <p>Thank you. Our career team will contact you shortly using the phone number or email you gave us.</p>
        <button type="button" className="btn btn--secondary" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const describedBy = (f: EnquiryField, hint?: boolean) =>
    errors[f] ? `${id(f)}-error` : hint ? `${id(f)}-hint` : undefined;

  const common = (f: EnquiryField, hint?: boolean) => ({
    id: id(f),
    name: f,
    value: values[f],
    disabled: busy,
    'aria-invalid': errors[f] ? (true as const) : undefined,
    'aria-describedby': describedBy(f, hint),
    onBlur: () => blur(f),
  });

  const err = (f: EnquiryField) =>
    errors[f] ? <p id={`${id(f)}-error`} className="field__error">{errors[f]}</p> : null;

  return (
    <form ref={formRef} className="card form-card" noValidate onSubmit={onSubmit} aria-busy={busy} aria-labelledby={`${uid}-title`}>
      <h3 id={`${uid}-title`}>Request a free counselling call</h3>
      <p>Fields marked <span aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.</p>

      <div className="form-grid">
        <div className="field full">
          <label htmlFor={id('fullName')}>Full name <span className="req" aria-hidden="true">*</span></label>
          <input {...common('fullName')} type="text" autoComplete="name" maxLength={80} required onChange={(e) => update('fullName', e.target.value)} />
          {err('fullName')}
        </div>

        <div className="field">
          <label htmlFor={id('phone')}>Phone <span className="req" aria-hidden="true">*</span></label>
          <input {...common('phone')} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} required onChange={(e) => update('phone', e.target.value)} />
          {err('phone')}
        </div>

        <div className="field">
          <label htmlFor={id('email')}>Email <span className="req" aria-hidden="true">*</span></label>
          <input {...common('email')} type="email" inputMode="email" autoComplete="email" maxLength={254} required onChange={(e) => update('email', e.target.value)} />
          {err('email')}
        </div>

        <div className="field">
          <label htmlFor={id('interestedDomain')}>Course interest <span className="req" aria-hidden="true">*</span></label>
          <select {...common('interestedDomain')} required onChange={(e) => update('interestedDomain', e.target.value)}>
            <option value="" disabled>Choose one</option>
            <optgroup label="Programs">
              {courses.map((c) => <option key={c.id} value={c.title}>{c.title}</option>)}
            </optgroup>
            <optgroup label="Career domains">
              {domains.map((d) => <option key={d.id} value={d.title}>{d.title}</option>)}
            </optgroup>
            <option value={NOT_SURE}>{NOT_SURE}</option>
          </select>
          {err('interestedDomain')}
        </div>

        <div className="field">
          <label htmlFor={id('background')}>Current background <span className="req" aria-hidden="true">*</span></label>
          <select {...common('background')} required onChange={(e) => update('background', e.target.value)}>
            <option value="" disabled>Choose one</option>
            {backgrounds.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          {err('background')}
        </div>

        <div className="field full">
          <label htmlFor={id('message')}>Message <span className="opt">(optional)</span></label>
          <textarea {...common('message', true)} maxLength={2000} rows={3} onChange={(e) => update('message', e.target.value)} />
          {errors.message ? err('message') : (
            <p id={`${id('message')}-hint`} className="field__hint">Your education, experience or goals help us prepare for the call.</p>
          )}
        </div>
      </div>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input ref={honeypotRef} id={`${uid}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div aria-live="polite">
        {status === 'error' && serverMessage ? (
          <p className="form-alert form-alert--error"><Icon name="alert" />{serverMessage}</p>
        ) : null}
        {status === 'unavailable' ? (
          <p className="form-alert form-alert--info">
            <Icon name="info" />
            <span>
              Online enquiries aren’t connected on this version of the site yet, so nothing was sent.
              Please call <a href={site.contact.phones[0].href}>{site.contact.phones[0].display}</a> or email{' '}
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
            </span>
          </p>
        ) : null}
      </div>

      <div className="form-foot">
        <button type="submit" className="btn btn--primary" disabled={busy}>
          {busy ? (<><span className="spinner" aria-hidden="true" /> Sending…</>) : (<>Request career guidance <Icon name="arrowRight" /></>)}
        </button>
        <p className="privacy">
          We’ll only use your details to respond to your enquiry.
        </p>
      </div>
    </form>
  );
}
