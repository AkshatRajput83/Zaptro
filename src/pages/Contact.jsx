import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "react-toastify";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("❌ Please fill all required fields", {
        position: "bottom-right",
      });
      setLoading(false);
      return;
    }

    // Send email to owner
    const templateParams = {
      to_email: import.meta.env.VITE_OWNER_EMAIL,
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject || "New Contact Form Submission",
      message: formData.message,
      reply_to: formData.email
    };

    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      templateParams
    )
    .then((response) => {
      toast.success("✅ Message sent successfully! I'll contact you soon.", {
        position: "bottom-right",
        autoClose: 3000,
      });
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Optional: Send confirmation email to user
      const confirmationParams = {
        to_email: formData.email,
        from_name: "Zaptro Team",
        subject: "We received your message - Zaptro",
        message: `Hi ${formData.name},\n\nThank you for reaching out to Zaptro! We've received your message and will get back to you within 24 hours.\n\nBest regards,\nZaptro Team`
      };

      emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        confirmationParams
      ).catch(() => {
        // Silent fail on confirmation email
      });
    })
    .catch((error) => {
      toast.error("❌ Failed to send message. Please try again.", {
        position: "bottom-right",
      });
    })
    .finally(() => {
      setLoading(false);
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 md:py-12 px-4">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8 md:mb-12 text-center">
        <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
          Get in <span className="text-red-500">Touch</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 px-2">
          Have questions? We'd love to hear from you. Send us a message!
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12 px-2">
        
        {/* INFO SECTION */}
        <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Contact Information</h2>
            <p className="text-sm md:text-base text-gray-600">
              Reach out through any channel and we'll get back to you ASAP.
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 md:space-y-6">
            {/* Address */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex-shrink-0 w-10 md:w-12 h-10 md:h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <MapPin className="text-red-500" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm md:text-base">Address</h3>
                <p className="text-gray-600 text-sm">Kanpur, Uttar Pradesh, India</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex-shrink-0 w-10 md:w-12 h-10 md:h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Mail className="text-blue-500" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm md:text-base">Email</h3>
                <a 
                  href="mailto:akshatrajput1104@gmail.com"
                  className="text-blue-600 hover:underline break-all text-sm"
                >
                  akshatrajput1104@gmail.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-3 md:gap-4">
              <div className="flex-shrink-0 w-10 md:w-12 h-10 md:h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Phone className="text-green-500" size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm md:text-base">Phone</h3>
                <a 
                  href="tel:+918303858043"
                  className="text-green-600 hover:underline text-sm"
                >
                  +91 8303858043
                </a>
              </div>
            </div>
          </div>

          {/* Response Time */}
          <div className="bg-red-50 border-l-4 border-red-500 p-3 md:p-4 rounded">
            <p className="text-gray-700 text-sm md:text-base">
              <strong>Response Time:</strong> We typically respond within 24 hours.
            </p>
          </div>
        </div>

        {/* FORM SECTION */}
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 border border-gray-200 order-1 lg:order-2">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Send us a Message</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
            {/* Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1 md:mb-2 text-sm md:text-base">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-sm md:text-base"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1 md:mb-2 text-sm md:text-base">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-sm md:text-base"
                required
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1 md:mb-2 text-sm md:text-base">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition text-sm md:text-base"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1 md:mb-2 text-sm md:text-base">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message here..."
                rows="4"
                className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition resize-none text-sm md:text-base"
                required
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 md:py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 text-sm md:text-base"
            >
              <Send size={18} />
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          <p className="text-xs md:text-sm text-gray-500 mt-4 text-center">
            We respect your privacy. Your information is secure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
