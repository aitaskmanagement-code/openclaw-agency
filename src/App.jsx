import { useState } from 'react'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your inquiry! We will contact you soon.')
    setFormData({ name: '', email: '', company: '', service: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">⚡ OpenClaw Agency</div>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="cta-btn" onClick={() => document.getElementById('contact').scrollIntoView()}>
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Automate Your Business with <span>OpenClaw</span> Intelligence</h1>
          <p>
            Transform your operations with cutting-edge AI automation. 
            We help businesses streamline workflows, boost productivity, and scale faster.
          </p>
          <div className="hero-buttons">
            <button className="cta-btn" onClick={() => document.getElementById('services').scrollIntoView()}>
              Explore Services
            </button>
            <button className="secondary-btn" onClick={() => document.getElementById('contact').scrollIntoView()}>
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="section-header">
          <h2>Our OpenClaw Services</h2>
          <p>Comprehensive AI solutions tailored to accelerate your business growth</p>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🤖</div>
            <h3>Workflow Automation</h3>
            <p>Automate repetitive tasks and streamline business processes with intelligent OpenClaw agents that learn and adapt to your operations.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📊</div>
            <h3>Data Analytics</h3>
            <p>Leverage AI-powered analytics to gain actionable insights from your business data and make informed decisions faster.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">💬</div>
            <h3>智能客服</h3>
            <p>Deploy AI chatbots that provide 24/7 customer support, handle inquiries instantly, and improve customer satisfaction.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔗</div>
            <h3>API Integration</h3>
            <p>Seamlessly connect OpenClaw with your existing tools and platforms for unified business automation.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📱</div>
            <h3>Mobile Automation</h3>
            <p>Automate Android tasks with Termux integration for on-the-go business operations and notifications.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🎯</div>
            <h3>Lead Generation</h3>
            <p>AI-powered lead capture and nurturing systems to grow your customer base and increase conversions.</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="section-header">
          <h2>About OpenClaw Agency</h2>
          <p>Pioneering the future of business automation</p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <h2>Empowering Businesses with AI</h2>
            <p>
              OpenClaw Agency is a leading provider of intelligent automation solutions. 
              We specialize in helping businesses leverage the power of OpenClaw to streamline 
              operations, reduce costs, and accelerate growth.
            </p>
            <p>
              Our team of experts combines deep technical knowledge with business acumen to 
              deliver customized solutions that address your unique challenges. From small 
              startups to enterprise organizations, we help businesses of all sizes transform 
              their operations with cutting-edge AI technology.
            </p>
            <p>
              Our OpenClaw platform runs locally on your infrastructure, ensuring data privacy 
              and security while providing powerful automation capabilities.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-card">
              <div className="stat-number">500+</div>
              <div className="stat-label">Businesses Automated</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50+</div>
              <div className="stat-label">AI Experts</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <div className="section-header">
          <h2>Transparent Pricing</h2>
          <p>Choose the plan that fits your business needs</p>
        </div>
        <div className="pricing-grid">
          <div className="pricing-card">
            <h3>Starter</h3>
            <div className="price">$499<span>/month</span></div>
            <ul>
              <li>Basic automation setup</li>
              <li>3 workflow automations</li>
              <li>Email support</li>
              <li>Monthly reports</li>
              <li>Standard integration</li>
            </ul>
            <button className="cta-btn" style={{width: '100%'}} onClick={() => document.getElementById('contact').scrollIntoView()}>
              Get Started
            </button>
          </div>
          <div className="pricing-card featured">
            <h3>Professional</h3>
            <div className="price">$999<span>/month</span></div>
            <ul>
              <li>Advanced automation</li>
              <li>10 workflow automations</li>
              <li>Priority support</li>
              <li>Weekly reports</li>
              <li>Custom integrations</li>
              <li>AI analytics dashboard</li>
            </ul>
            <button className="cta-btn" style={{width: '100%'}} onClick={() => document.getElementById('contact').scrollIntoView()}>
              Get Started
            </button>
          </div>
          <div className="pricing-card">
            <h3>Enterprise</h3>
            <div className="price">$2,499<span>/month</span></div>
            <ul>
              <li>Full automation suite</li>
              <li>Unlimited workflows</li>
              <li>24/7 dedicated support</li>
              <li>Real-time analytics</li>
              <li>Custom development</li>
              <li>On-premise deployment</li>
            </ul>
            <button className="cta-btn" style={{width: '100%'}} onClick={() => document.getElementById('contact').scrollIntoView()}>
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>Ready to automate your business? Let's talk.</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="john@company.com"
            />
          </div>
          <div className="form-group">
            <label htmlFor="company">Company Name</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your Company Inc."
            />
          </div>
          <div className="form-group">
            <label htmlFor="service">Interested Service</label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select a service</option>
              <option value="workflow">Workflow Automation</option>
              <option value="analytics">Data Analytics</option>
              <option value="chatbot">智能客服</option>
              <option value="integration">API Integration</option>
              <option value="mobile">Mobile Automation</option>
              <option value="leads">Lead Generation</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Tell us about your automation needs..."
            />
          </div>
          <button type="submit" className="cta-btn" style={{width: '100%'}}>
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 OpenClaw Agency. All rights reserved. Powered by AI.</p>
      </footer>
    </>
  )
}

export default App
