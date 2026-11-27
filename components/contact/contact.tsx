"use client";

/**
 * Contact section: heading and contact details on the left,
 * enquiry form on the right.
 */

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";
import SectionHeading from "@/components/shared/section-heading";
import ContactDetails from "./contact-details";
import ContactForm from "./contact-form";

export default function Contact() {
  return (
    <section id="contact" className="bg-cream py-24 lg:py-32">
      <div className="container-px mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
        <SectionHeading
          eyebrow="Get in touch"
          title={<>Let&rsquo;s talk about your project</>}
          description="Tell us what you need and the right person on our team will get back to you."
        >
          <ContactDetails />
        </SectionHeading>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          custom={1}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
