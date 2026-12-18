import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)

    setForm({
      name: '',
      email: '',
      message: '',
    })
  }

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-3xl font-bold text-purple-400 mb-6">
        Contact Us
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="w-full p-3 bg-gray-800 rounded-lg"
        />

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Your Email"
          required
          className="w-full p-3 bg-gray-800 rounded-lg"
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Your Message"
          required
          rows="5"
          className="w-full p-3 bg-gray-800 rounded-lg"
        />

        <button className="bg-purple-600 px-6 py-3 rounded-lg">
          Submit
        </button>
      </form>

      {submitted && (
        <p className="text-green-400 mt-4">
          Thank you! Your form was submitted successfully.
        </p>
      )}
    </div>
  )
}

export default Contact
