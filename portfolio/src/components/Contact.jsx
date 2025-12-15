import { motion } from "motion/react";
import { Phone, MapPin, Send } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useState } from "react";

export function Contact() {
  const [result, setResult] = useState("");

  const contactInfo = [
    {
      icon: SiWhatsapp,
      label: "WhatsApp",
      value: "+234 906 897 1487",
      href: "https://wa.me/2349068971487?text=Hi%20Kelechi!%20I%20want%20to%20get%20in%20touch%20with%20you",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+234 906 897 1487",
      href: "tel:+2349068971487",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Lagos State, Nigeria",
      href: "#",
    },
  ];

  // ✅ WORKING WEB3FORMS SUBMIT HANDLER
  const handleSubmit = async (event) => {
  event.preventDefault();
  setResult("Sending...");

  const formData = new FormData(event.target);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    console.log("Web3Forms Response:", data);

    if (data.success) {
      setResult("✅ Message sent successfully!");
      event.target.reset();

      // ✅ Auto clear success message after 3 seconds
      setTimeout(() => {
        setResult("");
      }, 3000);
    } else {
      setResult(`❌ ${data.message || "Submission failed"}`);

      setTimeout(() => {
        setResult("");
      }, 4000);
    }
  } catch (error) {
    console.error("Network Error:", error);
    setResult("❌ Network error. Check your internet.");

    setTimeout(() => {
      setResult("");
    }, 4000);
  }
};


  return (
    <section id="contact" className="min-h-screen flex items-center px-6 py-20">
      <div className="max-w-6xl mx-auto w-full">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Have a project in mind or just want to chat? Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* ✅ CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* REQUIRED BY WEB3FORMS */}
              <input
                type="hidden"
                name="access_key"
                value="4ff59a72-eafd-4d92-af44-6190c6eb0f44"
              />

              <div>
                <label className="block mb-2 text-white">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full px-6 py-4 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block mb-2 text-white">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="your.email@example.com"
                  className="w-full px-6 py-4 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block mb-2 text-white">Message</label>
                <textarea
                  name="message"
                  rows={6}
                  required
                  placeholder="Tell me about your project..."
                  className="w-full px-6 py-4 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-400 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>

              {/* ✅ STATUS MESSAGE */}
              {result && (
                <p className="text-center text-white mt-3">{result}</p>
              )}

            </form>
          </motion.div>

          {/* ✅ CONTACT INFO */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="p-8 rounded-2xl bg-white/20 border border-white/30">
              <h3 className="mb-6 text-lg font-semibold text-white">
                Contact Information
              </h3>

              <div className="space-y-6">
                {contactInfo.map((info, idx) => (
                  <motion.a
                    key={idx}
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 10 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center">
                      <info.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-300">{info.label}</p>
                      <p className="text-white">{info.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* EXTRA INFO */}
            <div className="p-8 rounded-2xl bg-indigo-500/20 border border-white/30">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Let's work together!
              </h3>
              <p className="text-gray-300 mb-6">
                I'm always interested in hearing about new projects and opportunities.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 rounded-full bg-white/20 border border-white/30 text-white">
                  Available for freelance
                </span>
                <span className="px-4 py-2 rounded-full bg-white/20 border border-white/30 text-white">
                  Open to opportunities
                </span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
