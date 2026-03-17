import React from "react";

export const ContactSection: React.FC = () => {
  return (
    <section className="page-section">
      <div className="container">
        <p className="eyebrow">Contact</p>
        <h2>Get in Touch</h2>
        <p className="page-lead">
          For booking enquiries or institute information, share your details
          below. This section mirrors the simple contact form from the footer.
        </p>
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div className="form-row">
            <label className="field">
              <span>
                Name<span className="required">*</span>
              </span>
              <input type="text" required />
            </label>
            <label className="field">
              <span>
                Email<span className="required">*</span>
              </span>
              <input type="email" required />
            </label>
          </div>
          <label className="field">
            <span>Message</span>
            <textarea rows={4} />
          </label>
          <button type="submit" className="primary-button">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

