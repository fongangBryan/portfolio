import { useState } from 'react'
import { FiSend } from 'react-icons/fi'
import './Contact.css'

function Contact({ isActive }) {
  const [form, setForm] = useState({ fullname: '', email: '', message: '' })

  const isValid =
    form.fullname.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.message.trim().length > 0

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const mailto = `mailto:pol.fongang@gmail.com?subject=Contact depuis portfolio - ${encodeURIComponent(form.fullname)}&body=${encodeURIComponent(form.message)}%0A%0A${encodeURIComponent(form.email)}`
    window.location.href = mailto
  }

  return (
    <article className={`article ${isActive ? 'active' : ''}`}>
      <header>
        <h2 className="h2 article-title">Contact</h2>
      </header>

      <section className="mapbox">
        <figure>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10502.0!2d2.0669!3d49.0367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e6c9c1c1c1c1c1%3A0x0!2sCergy%2C%20France!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
            width="400"
            height="300"
            loading="lazy"
            title="Cergy map"
          />
        </figure>
      </section>

      <section className="contact-form">
        <h3 className="h3 form-title">Me contacter</h3>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="input-wrapper">
            <input
              type="text"
              name="fullname"
              className="form-input"
              placeholder="Nom complet"
              required
              value={form.fullname}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="Adresse email"
              required
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="message"
            className="form-input"
            placeholder="Votre message"
            required
            value={form.message}
            onChange={handleChange}
          />

          <button className="form-btn" type="submit" disabled={!isValid}>
            <FiSend />
            <span>Envoyer</span>
          </button>
        </form>
      </section>
    </article>
  )
}

export default Contact
