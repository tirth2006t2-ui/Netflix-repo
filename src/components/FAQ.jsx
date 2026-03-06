import React, { useState } from "react";

function FAQ() {
  const faqs = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more on thousands of internet-connected devices. You can watch as much as you want, whenever you want, without a single ad — all for one low monthly price."
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device for a fixed monthly fee."
    },
    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly."
    },
    {
      question: "How do I cancel?",
      answer:
        "Netflix is flexible. You can easily cancel your account online in two clicks."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq">
      <h2>Frequently Asked Questions</h2>

      {faqs.map((item, index) => (
        <div key={index} className="faq-wrapper">
          <div
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            <span>{item.question}</span>
            <span className="icon">
              {activeIndex === index ? "✕" : "+"}
            </span>
          </div>

          <div
            className={`faq-answer ${
              activeIndex === index ? "show" : ""
            }`}
          >
            <p>{item.answer}</p>
          </div>
        </div>
      ))}

      {/* ✅ ADD EMAIL SECTION HERE */}
      <div className="faq-email-section">
        <p className="faq-email-text">
          Ready to watch? Enter your email to create or restart your membership.
        </p>

        <div className="email-box">
          <input type="email" placeholder="Email address" />
          <button>
            Get Started <span className="arrow">›</span>
          </button>
        </div>
      </div>

    </section>
  );
}

export default FAQ;