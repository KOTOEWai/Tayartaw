"use client"

import type React from "react"

import { useState } from "react"
import { Mail, MapPin, Phone } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: "", email: "", subject: "", message: "" })
    }, 3000)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section className="px-4 py-16 border-b border-border">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Get in Touch</h1>
          <p className="text-lg text-muted-foreground">
            Have questions or want to learn more? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <h2 className="text-2xl font-serif font-bold text-foreground">Contact Information</h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Mail className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-foreground">Email</h3>
                  <a
                    href="mailto:contact@buddhist.org"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    contact@buddhist.org
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-foreground">Address</h3>
                  <p className="text-muted-foreground">Yangon, Myanmar</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-foreground">Phone</h3>
                  <a href="tel:+95123456789" className="text-muted-foreground hover:text-primary transition-colors">
                    +95 (0) 123 456 789
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-4 pt-8 border-t border-border">
              <h3 className="font-semibold text-foreground">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="https://youtube.com"
                  className="px-4 py-2 bg-primary border border-border text-primary-foreground rounded-lg  hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  YouTube
                </a>
                <a
                  href="https://facebook.com"
                  className="px-4 py-2 bg-primary border border-border text-primary-foreground rounded-lg  hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-foreground">Send a Message</h2>

            {submitted ? (
              <div className="bg-green-950 border border-green-700 rounded-lg p-6 text-center space-y-2">
                <p className="text-green-300 font-semibold">Thank you for your message!</p>
                <p className="text-green-200 text-sm">We&apos;ll get back to you as soon as possible.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select a subject</option>
                    <option value="inquiry">General Inquiry</option>
                    <option value="teaching">Teaching Opportunity</option>
                    <option value="event">Event Invitation</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
