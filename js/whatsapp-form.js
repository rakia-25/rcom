(function () {
  'use strict';

  // Numéro WhatsApp principal (format international sans +)
  const BUSINESS_PHONE = '22789754948';

  const WhatsAppForm = {
    init: () => {
      const form = document.getElementById('whatsappForm');
      if (!form) return;
      form.addEventListener('submit', WhatsAppForm.handleSubmit);
    },

    handleSubmit: (e) => {
      e.preventDefault();

      const name = document.getElementById('name')?.value.trim();
      const service = document.getElementById('service')?.value.trim();

      if (!name || !service) {
        alert('Veuillez remplir les champs obligatoires (Nom et Service)');
        return;
      }

      const message = `Je m'appelle ${name}. J'aimerais avoir plus d'informations sur le service ${service}`;
      const whatsappUrl = `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      e.target.reset();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', WhatsAppForm.init);
  } else {
    WhatsAppForm.init();
  }
})();
