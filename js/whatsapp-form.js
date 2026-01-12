// ============================================
// WHATSAPP FORM MODULE
// ============================================
// Handles contact form submission and WhatsApp integration
// Pattern: IIFE (Immediately Invoked Function Expression) to avoid global scope pollution

(function() {
  'use strict';

  // ============================================
  // CONFIGURATION
  // ============================================
  // Business WhatsApp phone number (international format without +)
  const BUSINESS_PHONE = '22797404778';
  
  // ============================================
  // WHATSAPP FORM OBJECT
  // ============================================
  const WhatsAppForm = {
    // Initialize form event listeners
    init: () => {
      const form = document.getElementById('whatsappForm');
      if (!form) return;

      form.addEventListener('submit', WhatsAppForm.handleSubmit);
    },

    // Handle form submission and WhatsApp message creation
    handleSubmit: (e) => {
      e.preventDefault();

      // Extract and trim form values
      const name = document.getElementById('name')?.value.trim();
      const service = document.getElementById('service')?.value.trim();

      // Validate required fields
      if (!name || !service) {
        alert('Veuillez remplir les champs obligatoires (Nom et Service)');
        return;
      }

      // Build personalized WhatsApp message
      const message = `Je m'appelle ${encodeURIComponent(name)}. J'aimerais avoir plus d'informations sur le service ${encodeURIComponent(service)}`;
      
      // Construct WhatsApp API URL
      const whatsappUrl = `https://wa.me/${BUSINESS_PHONE}?text=${message}`;

      // Open WhatsApp in new window
      window.open(whatsappUrl, '_blank');

      // Clear form fields after submission
      e.target.reset();
    }
  };

  // ============================================
  // INITIALIZATION
  // ============================================
  // Initialize form when DOM is fully loaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', WhatsAppForm.init);
  } else {
    // If script runs after DOM load, initialize immediately
    WhatsAppForm.init();
  }
})();
