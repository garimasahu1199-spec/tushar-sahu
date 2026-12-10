
import React, { useEffect, useState } from "react";
import {
  Mail,
  User,
  BookOpen,
  GraduationCap,
  Target,
  Send,
  MessageSquare,
  CheckCircle,
  FileText,
  Phone,
} from "lucide-react";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [messageCount, setMessageCount] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const messages = JSON.parse(
      localStorage.getItem("amulContactMessages") || "[]"
    );
    setMessageCount(messages.length);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedMessages = JSON.parse(
      localStorage.getItem("amulContactMessages") || "[]"
    );

    const newMessage = {
      id: Date.now(),
      ...formData,
      date: new Date().toLocaleString(),
    };

    const updatedMessages = [...savedMessages, newMessage];

    localStorage.setItem(
      "amulContactMessages",
      JSON.stringify(updatedMessages)
    );

    setMessageCount(updatedMessages.length);
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const projectInfo = [
    {
      icon: <FileText />,
      title: "Project Title",
      value:
        "A Study on Consumer Buying Behaviour and Brand Loyalty Towards Amul Products",
      color: "blue",
    },
    {
      icon: <User />,
      title: "Student Name",
      value: "Tushar Sahu",
      color: "purple",
    },
    {
      icon: <GraduationCap />,
      title: "Course",
      value: "Master of Business Administration (MBA)",
      color: "green",
    },
    {
      icon: <Target />,
      title: "Specialization",
      value: "Sales & Marketing",
      color: "orange",
    },
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            <MessageSquare size={14} />
            CONTACT & SUPPORT
          </span>

          <h1>Let's Connect With Us</h1>

          <p>
            Have a question, suggestion or feedback regarding this MBA research
            project? Send your message using the contact form.
          </p>

          <div className="contact-hero-tag">
            <Mail size={15} />
            WE VALUE YOUR FEEDBACK
          </div>
        </div>

        <div className="contact-hero-icon">
          <MessageSquare size={60} />
          <span>GET IN TOUCH</span>
        </div>
      </section>

      {/* Statistics */}
      <section className="contact-stats">
        <div className="contact-stat-card">
          <div className="contact-stat-icon">
            <MessageSquare />
          </div>
          <div>
            <h3>{messageCount}</h3>
            <p>Messages Submitted</p>
          </div>
        </div>

        <div className="contact-stat-card">
          <div className="contact-stat-icon green">
            <CheckCircle />
          </div>
          <div>
            <h3>Open</h3>
            <p>Feedback Channel</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="contact-content-grid">
        {/* Project Information */}
        <section className="contact-panel project-info-panel">
          <div className="contact-panel-heading">
            <div className="contact-panel-heading-icon">
              <BookOpen />
            </div>
            <div>
              <h2>Project Information</h2>
              <p>Academic research project details</p>
            </div>
          </div>

          <div className="contact-info-list">
            {projectInfo.map((item, index) => (
              <div
                className="contact-info-card"
                key={item.title}
                style={{ "--delay": `${index * 0.1}s` }}
              >
                <div className={`contact-info-icon ${item.color}`}>
                  {item.icon}
                </div>

                <div>
                  <span>{item.title}</span>
                  <h3>{item.value}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-info-note">
            <GraduationCap size={20} />
            <p>
              This contact section is designed for academic queries,
              suggestions and feedback related to the MBA research study.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <section className="contact-panel contact-form-panel">
          <div className="contact-panel-heading">
            <div className="contact-panel-heading-icon">
              <Send />
            </div>
            <div>
              <h2>Send Your Message</h2>
              <p>Fill in the details below to submit your message</p>
            </div>
          </div>

          {submitted && (
            <div className="contact-success">
              <CheckCircle size={19} />
              <div>
                <strong>Message submitted successfully!</strong>
                <p>Your message has been saved in this browser.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="contact-form-grid">
              <label className="contact-field">
                <span>
                  <User size={14} /> Your Name
                </span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </label>

              <label className="contact-field">
                <span>
                  <Mail size={14} /> Email Address
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </label>
            </div>

            <label className="contact-field">
              <span>
                <FileText size={14} /> Subject
              </span>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter message subject"
                required
              />
            </label>

            <label className="contact-field">
              <span>
                <MessageSquare size={14} /> Your Message
              </span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message or suggestion here..."
                rows={6}
                required
              />
            </label>

            <button type="submit" className="contact-submit-button">
              <Send size={16} />
              Submit Message
            </button>
          </form>
        </section>
      </div>

      <div className="contact-footer">
        <GraduationCap size={16} />
        MBA MARKETING RESEARCH PROJECT
      </div>
    </div>
  );
}

export default Contact;
