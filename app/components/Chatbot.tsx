'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { MessageSquare, X, Send, Loader2, Check, Star, Home, User, Phone, Mail, Calendar, Bot, Zap, ImageIcon, MapPin } from 'lucide-react'
import { cn } from '@/app/lib/utils'
import { generateWhatsAppLink } from '@/app/lib/whatsapp'

interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
  isTyping?: boolean
}

interface ChatbotProps {
  propertyTitle?: string
  propertySlug?: string
  agentPhone?: string
  initialMessage?: string
  companyName?: string
  logo?: string
}

export function Chatbot({
  propertyTitle,
  propertySlug,
  agentPhone,
  initialMessage,
  companyName = 'VRJ Developers and Interiors',
  logo = '/logo.svg',
}: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showContactForm, setShowContactForm] = useState(false)
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: 'general' as string,
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const chatRef = useRef<HTMLDivElement>(null)
  const sessionIdRef = useRef<string>('')
  
  useEffect(() => {
    if (!sessionIdRef.current) {
      sessionIdRef.current = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    }
  }, [])

  const whatsappNumber = agentPhone || process.env.NEXT_PUBLIC_WHATSAPP_AGENT_PHONE || '+918748899872'
  const companyEmail = process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'yogishbr@gmail.com'
  const companyLocationHead = process.env.NEXT_PUBLIC_COMPANY_LOCATION_HEAD || 'Bengaluru - Head Office'
  const companyLocationBranch = process.env.NEXT_PUBLIC_COMPANY_LOCATION_BRANCH || 'Chikkamagaluru - Branch Office'

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

      useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMsg: Message = {
        id: `msg_${Date.now()}`,
        role: 'assistant',
        content: initialMessage || `👋 Hello! Welcome to ${companyName}. I'm your virtual assistant. How can I help you today?

💫 **"Your dream is our Goal"** 💫

You can ask me about:
🏠 Property listings (buy/rent)
📍 Locations & neighborhoods
💰 Pricing & offers
📅 Schedule a viewing
🤝 Connect with an agent
💬 Or just type your question!

---
📧 Email: ${companyEmail}
📍 ${companyLocationHead}
📍 ${companyLocationBranch}
📱 WhatsApp: ${whatsappNumber.replace(/(\+\d{2})(\d{5})(\d{5})/, '$1 $2 $3')}`,
        timestamp: new Date(),
      }
      setMessages([welcomeMsg])
    }
  }, [isOpen, initialMessage, messages.length, companyName, companyEmail, companyLocationHead, companyLocationBranch, whatsappNumber])

  const addMessage = useCallback((role: 'user' | 'assistant' | 'system', content: string, isTyping = false) => {
    const newMessage: Message = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      role,
      content,
      timestamp: new Date(),
      isTyping,
    }
    setMessages((prev) => [...prev, newMessage])
    return newMessage.id
  }, [])

  const updateMessage = useCallback((id: string, content: string, isTyping = false) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, content, isTyping } : msg))
    )
  }, [])

  const getBotResponse = useCallback((userMsg: string): string => {
    const msg = userMsg.toLowerCase()

    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg === 'start') {
      return `👋 Hello! Welcome to VRJ Developers and Interiors. I'm your virtual assistant. How can I help you today?

You can ask me about:
🏠 Property listings (buy/rent)
📍 Locations & neighborhoods
💰 Pricing & offers
📅 Schedule a viewing
🤝 Connect with an agent
💬 Or just type your question!`
    }

    if (msg.includes('buy') || msg.includes('rent') || msg.includes('property') || msg.includes('listing') || msg.includes('house') || msg.includes('apartment') || msg.includes('villa')) {
      return `Great! I'd love to help you with property inquiries. 🏠

Could you tell me:
1. Are you looking to *buy* or *rent*?
2. What *type* of property? (Apartment, House, Villa, Commercial, Land)
3. Preferred *location/area*?
4. *Budget range*?
5. Number of *bedrooms* needed?

Or share a property link you're interested in!`
    }

    if (msg.includes('view') || msg.includes('visit') || msg.includes('schedule') || msg.includes('booking') || msg.includes('appointment') || msg.includes('tour')) {
      return `Perfect! Let's schedule a viewing. 📅

I'll need a few details:
1. *Property* (or share the link)
2. *Preferred date & time*
2. *Type of viewing:* Physical / Virtual / Consultation
3. Your *name* and *phone number*

Once you provide these, I'll notify our agent instantly via WhatsApp and they'll confirm with you!`
    }

    if (msg.includes('agent') || msg.includes('broker') || msg.includes('talk') || msg.includes('speak') || msg.includes('contact') || msg.includes('call') || msg.includes('human')) {
      return `I'll connect you with one of our expert agents! 🤝

Please share:
1. Your *name*
2. *Phone number* (for WhatsApp/call)
3. *Email* (optional)
4. What you're looking for

Our agent will reach out within 15 minutes via WhatsApp!`
    }

    if (msg.includes('thank') || msg.includes('thanks') || msg.includes('bye') || msg.includes('goodbye')) {
      return `Thank you for contacting VRJ Developers and Interiors! 🏠

Our agent has been notified and will reach out to you on WhatsApp shortly at the number you provided.

Is there anything else I can help you with today?`
    }

    if (msg.includes('offer') || msg.includes('discount') || msg.includes('deal') || msg.includes('promotion')) {
      return `We have some amazing offers! 🎉

Check out our *Special Offers* page for:
• Limited-time discounts
• Special financing options
• Free consultation services
• Exclusive new arrival deals

Would you like me to show you current offers, or do you have a specific property in mind?`
    }

    if (msg.includes('new') || msg.includes('arrival') || msg.includes('latest') || msg.includes('recent')) {
      return `Our *New Arrivals* are updated daily! 🆕

You can browse the latest properties on our New Arrivals page, or tell me your preferences and I'll highlight the best matches for you.

What are you looking for?`
    }

    return `I want to make sure you get the best help! 🙏

Could you please share:
• Your *name*
• *Phone number* (for WhatsApp)
• What you're looking for

Our agent will contact you directly on WhatsApp shortly!

Or choose from these quick options:
🏠 Browse Properties
📅 Schedule Viewing
🤝 Talk to Agent
🎉 View Offers
🆕 New Arrivals`
  }, [])

  const handleSendMessage = useCallback(async () => {
    if (!input.trim()) return

    const userMessage = input.trim()
    setInput('')

    addMessage('user', userMessage)

    setIsTyping(true)
    const typingId = addMessage('assistant', '', true)

    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 600))

    const botResponse = getBotResponse(userMessage)
    updateMessage(typingId, botResponse, false)
    setIsTyping(false)

    const lowerMsg = userMessage.toLowerCase()
    if (
      lowerMsg.includes('agent') ||
      lowerMsg.includes('broker') ||
      lowerMsg.includes('talk') ||
      lowerMsg.includes('speak') ||
      lowerMsg.includes('contact') ||
      lowerMsg.includes('call') ||
      lowerMsg.includes('human') ||
      lowerMsg.includes('view') ||
      lowerMsg.includes('visit') ||
      lowerMsg.includes('schedule') ||
      lowerMsg.includes('booking')
    ) {
      setTimeout(() => setShowContactForm(true), 500)
    }
  }, [input, addMessage, getBotResponse, updateMessage])

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

      try {
      const propertyUrl = propertySlug
        ? `${typeof window !== 'undefined' ? window.location.origin : ''}/properties/${propertySlug}`
        : undefined

      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: sessionIdRef.current,
          userName: contactForm.name,
          userPhone: contactForm.phone,
          userEmail: contactForm.email,
          inquiryType: contactForm.inquiryType,
          propertyTitle,
          propertySlug,
          propertyUrl,
          message: contactForm.message || `Inquiry from chatbot: ${contactForm.inquiryType}`,
          messages: messages.map((m) => ({
            role: m.role,
            content: m.content,
            timestamp: m.timestamp.toISOString(),
          })),
          userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
          referrer: typeof document !== 'undefined' ? document.referrer : '',
        }),
      })

      const data = await response.json()

      if (data.success) {
        setSubmitted(true)
        
        // Generate and open WhatsApp link
        const whatsappLink = generateWhatsAppLink({
          userName: contactForm.name,
          userPhone: contactForm.phone,
          userEmail: contactForm.email,
          inquiryType: contactForm.inquiryType,
          propertyTitle,
          propertyUrl,
          message: contactForm.message || `Inquiry from chatbot: ${contactForm.inquiryType}`,
          agentPhone: whatsappNumber,
        })
        
        // Open WhatsApp in new tab
        if (typeof window !== 'undefined') {
          window.open(whatsappLink, '_blank', 'noopener,noreferrer')
        }
        
        addMessage('system', `✅ Your inquiry has been submitted! Opening WhatsApp to connect you with our agent...`)
        setShowContactForm(false)
        setContactForm({ name: '', phone: '', email: '', inquiryType: 'general', message: '' })
      } else {
        addMessage('system', `❌ Failed to submit inquiry. Please try again or contact us directly on WhatsApp.`)
      }
    } catch (error) {
      addMessage('system', `❌ Error submitting inquiry. Please try again.`)
    } finally {
      setSubmitting(false)
    }
  }

  const quickReplies = [
    { label: '🏠 Browse Properties', value: 'I want to browse properties' },
    { label: '📅 Schedule Viewing', value: 'I want to schedule a viewing' },
    { label: '🤝 Talk to Agent', value: 'I want to talk to an agent' },
    { label: '🎉 View Offers', value: 'Show me current offers' },
    { label: '🆕 New Arrivals', value: 'Show me new arrivals' },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center animate-bounce-subtle"
          aria-label="Open chatbot"
        >
          <MessageSquare className="w-7 h-7 text-primary-foreground" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground rounded-full text-xs font-bold flex items-center justify-center animate-ping">
            1
          </span>
        </button>
      )}

      {isOpen && (
        <div
          ref={chatRef}
          className="fixed bottom-6 right-6 w-full max-w-sm md:max-w-md lg:max-w-lg h-[500px] md:h-[600px] bg-background rounded-2xl shadow-2xl border border-border overflow-hidden flex flex-col animate-slide-up"
          role="dialog"
          aria-label="Chatbot"
        >
          <div className="flex items-center justify-between p-4 border-b border-border bg-gradient-to-r from-primary/10 to-primary/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
                {logo?.endsWith('.svg') ? (
                  <img src={logo} alt={companyName} className="w-full h-full object-cover" />
                ) : logo?.endsWith('.png') || logo?.endsWith('.jpg') || logo?.endsWith('.jpeg') ? (
                  <img src={logo} alt={companyName} className="w-full h-full object-cover" />
                ) : (
                  <Bot className="w-5 h-5 text-primary" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{companyName} Assistant</h3>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                  Online - Typically replies in minutes
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Close chatbot"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={chatRef}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex gap-3 animate-fade-in',
                  msg.role === 'user' && 'flex-row-reverse'
                )}
              >
                <div
                  className={cn(
                    'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : msg.role === 'system'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                      : 'bg-primary/10 text-primary'
                  )}
                >
                  {msg.role === 'user' ? (
                    <User className="w-4 h-4" />
                  ) : msg.role === 'system' ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                </div>
                <div
                  className={cn(
                    'max-w-[75%] px-4 py-2.5 rounded-2xl',
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-md'
                      : msg.role === 'system'
                      ? 'bg-amber-50 text-amber-900 dark:bg-amber-900/30 dark:text-amber-100 border border-amber-200'
                      : 'bg-muted text-foreground rounded-bl-md'
                  )}
                >
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
                  <p className="text-xs opacity-60 mt-1 text-right">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-muted rounded-2xl px-4 py-2.5 rounded-bl-md">
                  <div className="flex gap-1 items-center">
                    <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {showContactForm && !submitted && (
            <form onSubmit={handleContactSubmit} className="p-4 border-t border-border bg-background/50 space-y-3 max-h-[300px] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-foreground">Share your details for WhatsApp callback</h4>
                <button
                  type="button"
                  onClick={() => setShowContactForm(false)}
                  className="p-1 rounded hover:bg-muted text-muted-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="name" className="text-xs font-medium text-muted-foreground">Name *</label>
                  <input
                    id="name"
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm((prev) => ({ ...prev, name: e.target.value }))}
                    className="mt-1 w-full px-3 py-2 text-sm border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-xs font-medium text-muted-foreground">Phone *</label>
                  <input
                    id="phone"
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm((prev) => ({ ...prev, phone: e.target.value }))}
                    className="mt-1 w-full px-3 py-2 text-sm border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="text-xs font-medium text-muted-foreground">Email</label>
                <input
                  id="email"
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm((prev) => ({ ...prev, email: e.target.value }))}
                  className="mt-1 w-full px-3 py-2 text-sm border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="inquiryType" className="text-xs font-medium text-muted-foreground">Inquiry Type</label>
                <select
                  id="inquiryType"
                  value={contactForm.inquiryType}
                  onChange={(e) => setContactForm((prev) => ({ ...prev, inquiryType: e.target.value }))}
                  className="mt-1 w-full px-3 py-2 text-sm border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="general">General Inquiry</option>
                  <option value="viewing">Property Viewing</option>
                  <option value="price">Price Inquiry</option>
                  <option value="booking">Booking Request</option>
                  <option value="virtual_tour">Virtual Tour</option>
                  <option value="agent_contact">Agent Contact</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="text-xs font-medium text-muted-foreground">Additional Details</label>
                <textarea
                  id="message"
                  value={contactForm.message}
                  onChange={(e) => setContactForm((prev) => ({ ...prev, message: e.target.value }))}
                  rows={3}
                  className="mt-1 w-full px-3 py-2 text-sm border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Any specific property, requirements, or questions..."
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send & Get WhatsApp Callback
                  </>
                )}
              </button>
              <p className="text-xs text-center text-muted-foreground">
                We'll notify our agent via WhatsApp instantly. They'll contact you within 15 minutes.
              </p>
            </form>
          )}

          {submitted && (
            <div className="p-4 border-t border-border bg-green-50 dark:bg-green-900/20 text-center animate-fade-in">
              <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-3">
                <Check className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h4 className="font-semibold text-green-800 dark:text-green-200">Inquiry Submitted!</h4>
              <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                Our agent will reach out to you on WhatsApp shortly.
              </p>
              <div className="mt-4 p-3 bg-background rounded-lg border border-border text-left text-xs">
                <p className="font-medium text-foreground mb-2">Our Contact Details:</p>
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Mail className="w-3.5 h-3.5" />
                  <span>{companyEmail}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{whatsappNumber.replace(/(\+\d{2})(\d{5})(\d{5})/, '$1 $2 $3')}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{companyLocationHead}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{companyLocationBranch}</span>
                </div>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-3 text-sm text-primary hover:underline"
              >
                Start new conversation
              </button>
            </div>
          )}

          {!showContactForm && !submitted && (
            <div className="p-4 border-t border-border bg-background/50">
              <p className="text-xs text-center text-muted-foreground mb-3">Quick options</p>
              <div className="grid grid-cols-2 gap-2">
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setInput(reply.value)
                      handleSendMessage()
                    }}
                    className="px-3 py-2 text-sm border border-border rounded-lg hover:bg-muted transition-colors text-left hover:border-primary/50"
                  >
                    {reply.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!showContactForm && !submitted && (
            <div className="p-4 border-t border-border bg-background/50">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Instant WhatsApp notification to agent</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                <Phone className="w-3.5 h-3.5 text-green-500" />
                <span>Agent calls/message you within 15 mins</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                <Mail className="w-3.5 h-3.5 text-blue-500" />
                <span>Email confirmation sent</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-primary mt-2 px-2 py-1 bg-primary/10 rounded-lg">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp: {whatsappNumber.replace(/(\+\d{2})(\d{5})(\d{5})/, '$1 $2 $3')}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2 px-2 py-1 bg-muted/50 rounded-lg">
                <Mail className="w-3.5 h-3.5" />
                <span>{companyEmail}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1 px-2 py-1 bg-muted/50 rounded-lg">
                <MapPin className="w-3.5 h-3.5" />
                <span>{companyLocationHead}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1 px-2 py-1 bg-muted/50 rounded-lg">
                <MapPin className="w-3.5 h-3.5" />
                <span>{companyLocationBranch}</span>
              </div>
            </div>
          )}

          <div className="p-4 border-t border-border bg-background">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2.5 text-sm border border-input bg-background rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                disabled={isTyping || submitting}
                aria-label="Chat input"
              />
              <button
                onClick={handleSendMessage}
                disabled={!input.trim() || isTyping || submitting}
                className="p-2.5 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

