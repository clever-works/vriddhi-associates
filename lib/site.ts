/**
 * Company contact details in one place.
 * Change a phone number, email or link here and it updates everywhere
 * on the site (hero, contact section, floating buttons).
 */

export const site = {
  name: "Vriddhi Associates",
  location: "Chennai, Tamil Nadu",
  website: "www.vriddhi-associates.com",

  phones: [
    { display: "+91 98401 97891", tel: "+919840197891" },
    { display: "+91 90430 12921", tel: "+919043012921" },
  ],

  emails: ["vriddhikanchana@gmail.com", "svinanand@gmail.com"],

  facebook: "https://www.facebook.com/profile.php?id=100063951946019",

  whatsapp: {
    number: "919840197891",
    message:
      "Hi Vriddhi Associates, I'd like to know more about your property solutions.",
  },
} as const;

/** Ready-to-use WhatsApp chat link with the greeting pre-filled. */
export const whatsappLink = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(
  site.whatsapp.message
)}`;
