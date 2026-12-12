import { useState } from 'react'

const API_ORIGIN = (import.meta.env.VITE_API_URL ?? '').replace(/\/+$/, '')
const API_CONTACT_URL = `${API_ORIGIN}/api/Clients/Contact`

const contactInputClass =
  'mb-[17px] box-border w-full border border-[#ccc] p-[15px] outline-none'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const res = await fetch(API_CONTACT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      })
      const body = await res.json().catch(() => null)
      if (!res.ok) {
        throw new Error(body?.message ?? `Failed to send message (${res.status})`)
      }
      setSuccessMessage(body?.message ?? 'Your message has been sent successfully.')
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Unable to send message.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      {/* ---------- Contact Us ---------- */}
      <section className="mx-auto w-[80%] py-[80px]">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17021.276228446237!2d106.82762665422128!3d10.844396528934974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317520c0fc8a391d%3A0xfdf215123377cc02!2sVinhomes%20Grand%20Park%2C%20Long%20Binh%2C%20Ho%20Chi%20Minh%2C%20Vietnam!5e1!3m2!1sen!2sus!4v1786111026953!5m2!1sen!2sus" width="600" height="450" className="w-full border-0" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" title="Office Location Map"></iframe>
      </section>

      <section className="mx-auto w-[80%]">
        <div className="mt-[5%] flex flex-col justify-between md:flex-row">
          <div className="mb-[30px] basis-[48%]">
            <div className="mb-[40px] flex items-center">
              <i className="fa fa-home m-[10px] mr-[30px] text-[28px]! text-[#f44336]"></i>
              <span>
                <h5 className="mb-[5px] text-[20px] font-normal text-[#555]">S503.1415 Building, Vinhomes Grand Park</h5>
                <p className="p-0 text-[14px] leading-[22px] font-light text-[#777]">Nguyen Xien Road, Long Binh, Ho Chi Minh City, Viet Nam</p>
              </span>
            </div>
            <div className="mb-[40px] flex items-center">
              <i className="fa fa-phone m-[10px] mr-[30px] text-[28px]! text-[#f44336]"></i>
              <span>
                <h5 className="mb-[5px] text-[20px] font-normal text-[#555]">+84 (909) 374 553</h5>
                <p className="p-0 text-[14px] leading-[22px] font-light text-[#777]">Monday to Friday, 8AM to 5PM</p>
              </span>
            </div>
            <div className="mb-[40px] flex items-center">
              <i className="fa fa-envelope-o m-[10px] mr-[30px] text-[28px]! text-[#f44336]"></i>
              <span>
                <h5 className="mb-[5px] text-[20px] font-normal text-[#555]">maithiphuongthao72@outlook.com.vn</h5>
                <p className="p-0 text-[14px] leading-[22px] font-light text-[#777]">Email us your query</p>
              </span>
            </div>
          </div>
          <div className="mb-[30px] basis-[48%]">
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" required className={contactInputClass} />
              <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email address" required className={contactInputClass} />
              <input type="text" name="subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Enter your subject" required className={contactInputClass} />
              <textarea rows={8} name="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message" required className={contactInputClass}></textarea>
              {errorMessage && <p className="mb-3 text-[14px] text-red-600">{errorMessage}</p>}
              {successMessage && <p className="mb-3 text-[14px] text-green-600">{successMessage}</p>}
              <button type="submit" disabled={submitting} className="relative inline-block cursor-pointer border border-[#f44336] bg-transparent px-[13px] py-3 text-[13px] text-[#f44336] no-underline transition-colors duration-1000 hover:bg-[#f44336] hover:text-white disabled:cursor-not-allowed disabled:opacity-50">{submitting ? 'Sending...' : 'Send Message'}</button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
