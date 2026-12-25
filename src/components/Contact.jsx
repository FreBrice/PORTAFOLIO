import React from "react";
import { FaClock, FaEnvelope, FaMapMarkedAlt, FaPhone } from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";
import ContactForm from "../ui/ContactForm";

export default function Contact() {
  const contactInfo = [
    {
      icon: <FaMapMarkedAlt className="h-6 w-6 text-primary" />,
      title: "Ubicación",
      details: "Madrid, España",
    },
    {
      icon: <FaPhone className="h-6 w-6 text-primary" />,
      title: "Teléfono",
      details: "+34 614 72 07 75",
    },
    {
      icon: <FaEnvelope className="h-6 w-6 text-primary" />,
      title: "Email",
      details: "fredyhy85@gmail.com",
    },
    {
      icon: <FaClock className="h-6 w-6 text-primary" />,
      title: "Horario",
      details: "Lun - Vie: 9:00 AM - 6:00 PM",
    },
  ];

  const handleFormSubmit = async (formData) => {
    // Fallback honesto: sin backend, abrimos el cliente de correo del visitante
    // con el mensaje precargado hacia mi dirección real.
    const mailtoHref = `mailto:fredyhy85@gmail.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Nombre: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoHref;
  };

  return (
    <section id="contact" className="bg-gray-900 py-20">
      <div className="container-section">
        <SectionTitle
          title="contacto"
          subtitle="¿Tienes un proyecto en mente? ¡Hablemos sobre ello!"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Información del contacto */}
          <div className="lg:col-span-1">
            <div className="bg-dark rounded-lg shadow-md p-6 h-full">
              <h3 className="text-xl font-bold text-light mb-6">
                Información de Contacto
              </h3>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 mt-1">{info.icon}</div>

                    <div className="ml-4">
                      <h4 className="text-lg font semibold text-light">
                        {info.title}
                      </h4>
                      <p className="text-gray-400">
                        {info.details}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mapa */}
              <div className="mt-8 bg-gray-700 rounded-lg h-[400px] overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d194348.23367873268!2d-3.8443427341738836!3d40.43783728697127!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd422997800a3c81%3A0xc436dec1618c2269!2sMadrid!5e0!3m2!1ses!2ses!4v1748686739648!5m2!1ses!2ses"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Formulario de contacto */}
          <div className="lg:col-span-2">
                <div className="bg-dark rounded-lg shadow-md p-6">
                    <h3 className="text-xl font-bold text-light mb-6">
                        Envíame un Mensaje
                    </h3>
                    <ContactForm onSubmit={handleFormSubmit}/>
                </div>
          </div>
        </div>
      </div>
    </section>
  );
}
