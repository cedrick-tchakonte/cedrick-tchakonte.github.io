import emailjs from '@emailjs/browser'
import clsx from 'clsx'
import Head from 'next/head'
import { useState } from 'react'
import { SimpleLayout } from '@/components/SimpleLayout'
import siteMetadata from '@/data/siteMetadata'
import { useT } from '@/i18n'

const textLink =
  'underline decoration-primaryText-300 underline-offset-4 hover:decoration-accent-500 dark:decoration-primaryText-600'

const labelClass = 'block font-display text-sm font-medium text-primaryText-900 dark:text-primaryText-100'

const inputClass =
  'mt-2 block w-full rounded-sm border-primaryText-300 bg-white px-3 py-2.5 text-primaryText-900 placeholder:text-primaryText-400 focus:border-accent-500 focus:ring-accent-500 dark:border-primaryText-700 dark:bg-primaryText-900 dark:text-primaryText-100'

const Contact = () => {
  const t = useT()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  // handle first name change
  const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFirstName(e.target.value)
  }

  // handle last name change
  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLastName(e.target.value)
  }

  // handle email change
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
  }

  // handle phone change
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value)
  }

  // handle subject change
  const handleSubjectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSubject(e.target.value)
  }

  // handle message change
  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value)
  }

  const handleOnSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')

    const templateParams = {
      firstName,
      lastName,
      email,
      phone,
      subject,
      message,
    }

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        templateParams,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_USER_ID
      )
      .then(
        () => {
          setStatus('success')
          setFirstName('')
          setLastName('')
          setEmail('')
          setPhone('')
          setSubject('')
          setMessage('')
        },
        () => {
          setStatus('error')
        }
      )
  }

  return (
    <>
      <Head>
        <title>{`${t({ en: 'Contact', fr: 'Contact' })} - ${siteMetadata.author}`}</title>
        <meta name="description" content={t({ en: 'Contact', fr: 'Contact' })} />
      </Head>
      <SimpleLayout
        title={t(siteMetadata.contactTitle)}
        intro={t(siteMetadata.contactSubtitle)}
      >
        <section aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="sr-only">
            {t({ en: 'Contact', fr: 'Contact' })}
          </h2>
          <div
            className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-0"
          >
            <dl className="space-y-6 lg:col-span-2">
              <div>
                <dt className={labelClass}>{t({ en: 'Email', fr: 'Par e-mail' })}</dt>
                <dd className="mt-1">
                  <a className={textLink} href={`mailto:${siteMetadata.email}`}>
                    {siteMetadata.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className={labelClass}>{t({ en: 'Phone', fr: 'Par téléphone' })}</dt>
                <dd className="mt-1">
                  <a className={textLink} href={`tel:${siteMetadata.phoneNumber.replace(/ /g, '')}`}>
                    {siteMetadata.phoneNumber}
                  </a>
                </dd>
              </div>
              <div>
                <dt className={labelClass}>CV</dt>
                <dd className="mt-1">
                  <a className={textLink} href={t(siteMetadata.cv)} target="_blank" rel="noopener">
                    {t({ en: 'Download my CV (PDF, one page)', fr: 'Télécharger mon CV (PDF, une page)' })}
                  </a>
                </dd>
              </div>
              <div>
                <dt className={labelClass}>{t({ en: 'Elsewhere', fr: 'Ailleurs' })}</dt>
                <dd className="mt-1 flex flex-wrap gap-x-5">
                  <a className={textLink} href={siteMetadata.socials.linkedin}>
                    LinkedIn
                  </a>
                  <a className={textLink} href={siteMetadata.socials.github}>
                    GitHub
                  </a>
                  <a className={textLink} href={siteMetadata.socials.x}>
                    X
                  </a>
                </dd>
              </div>
            </dl>

            <div className="border-t border-primaryText-300 pt-8 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0 dark:border-primaryText-700">
              <h3 className="font-display text-xl font-semibold text-primaryText-900 dark:text-primaryText-50">
                {t({ en: 'Or leave a message here', fr: 'Ou laissez un message ici' })}
              </h3>
              <form
                onSubmit={handleOnSubmit}
                method="POST"
                className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-6"
              >
                <div>
                  <label htmlFor="first-name" className={labelClass}>
                    {t({ en: 'First name', fr: 'Prénom' })}
                  </label>
                  <input
                    value={firstName}
                    onChange={handleFirstNameChange}
                    type="text"
                    name="first-name"
                    id="first-name"
                    autoComplete="given-name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="last-name" className={labelClass}>
                    {t({ en: 'Last name', fr: 'Nom' })}
                  </label>
                  <input
                    value={lastName}
                    onChange={handleLastNameChange}
                    type="text"
                    name="last-name"
                    id="last-name"
                    autoComplete="family-name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    {t({ en: 'Email', fr: 'E-mail' })}
                  </label>
                  <input
                    value={email}
                    onChange={handleEmailChange}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className={inputClass}
                  />
                </div>
                <div>
                  <div className="flex justify-between gap-4">
                    <label htmlFor="phone" className={labelClass}>
                      {t({ en: 'Phone', fr: 'Téléphone' })}
                    </label>
                    <span id="phone-optional" className="text-sm text-primaryText-500">
                      {t({ en: 'Optional', fr: 'Optionnel' })}
                    </span>
                  </div>
                  <input
                    value={phone}
                    onChange={handlePhoneChange}
                    type="text"
                    name="phone"
                    id="phone"
                    autoComplete="tel"
                    className={inputClass}
                    aria-describedby="phone-optional"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="subject" className={labelClass}>
                    {t({ en: 'Subject', fr: 'Objet' })}
                  </label>
                  <input
                    value={subject}
                    onChange={handleSubjectChange}
                    type="text"
                    name="subject"
                    id="subject"
                    className={inputClass}
                  />
                </div>
                <div className="sm:col-span-2">
                  <div className="flex justify-between gap-4">
                    <label htmlFor="message" className={labelClass}>
                      {t({ en: 'Message', fr: 'Message' })}
                    </label>
                    <span id="message-max" className="text-sm text-primaryText-500">
                      {t({ en: 'Max. 500 characters', fr: 'Max. 500 caractères' })}
                    </span>
                  </div>
                  <textarea
                    value={message}
                    onChange={handleMessageChange}
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={500}
                    className={inputClass}
                    aria-describedby="message-max"
                  />
                </div>
                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-end sm:gap-4">
                  <p
                    aria-live="polite"
                    className={clsx(
                      'text-sm',
                      status === 'success' && 'text-green-600 dark:text-green-400',
                      status === 'error' && 'text-red-600 dark:text-red-400'
                    )}
                  >
                    {status === 'success' &&
                      t({
                        en: 'Thanks! Your message has been sent.',
                        fr: 'Merci ! Votre message a bien été envoyé.',
                      })}
                    {status === 'error' &&
                      t({
                        en: 'Something went wrong. Please try again or email me directly.',
                        fr: "Une erreur est survenue. Veuillez réessayer ou m'écrire directement par e-mail.",
                      })}
                  </p>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    aria-busy={status === 'sending'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent-700 px-5 py-2.5 font-display text-[0.95rem] font-semibold text-white transition-colors hover:bg-accent-800 disabled:opacity-60 sm:w-auto dark:bg-accent-300 dark:text-accent-950 dark:hover:bg-accent-200"
                  >
                    {status === 'sending' && (
                      <svg
                        className="h-4 w-4 motion-safe:animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                    )}
                    {status === 'sending'
                      ? t({ en: 'Sending…', fr: 'Envoi…' })
                      : t({ en: 'Send message', fr: 'Envoyer le message' })}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </SimpleLayout>
    </>
  )
}

export default Contact
