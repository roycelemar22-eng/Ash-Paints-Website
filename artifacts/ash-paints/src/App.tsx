import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Menu, X, Paintbrush, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";

// Animations
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Form Schema
const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Valid email is required"),
  projectType: z.string().min(1, "Please select a project type"),
  details: z.string().min(10, "Please provide some details"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    setFormStatus("submitting");
    // Simulate API call
    setTimeout(() => {
      setFormStatus("success");
      toast({
        title: "Request sent successfully",
        description: "We'll get back to you within a day.",
        duration: 5000,
      });
      reset();
      setTimeout(() => setFormStatus("idle"), 3000);
    }, 1500);
  };

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Our Work", href: "#gallery" },
    { name: "Process", href: "#process" },
    { name: "Service Area", href: "#area" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <div className="font-sans text-[var(--color-brand-ink)] bg-[var(--color-brand-cream)] min-h-screen">
      {/* 1. Utility Bar */}
      <div className="bg-[var(--color-brand-charcoal)] text-white py-2 px-4 md:px-8 text-sm flex flex-col md:flex-row justify-between items-center z-50 relative">
        <div className="flex items-center gap-6">
          <a href="tel:2165550142" className="flex items-center gap-2 hover:text-[var(--color-brand-green-light)] transition-colors" data-testid="link-phone-utility">
            <Phone size={14} className="text-[var(--color-brand-green)]" />
            (216) 555-0142
          </a>
          <a href="mailto:info@ashpaintsllc.com" className="hidden md:block hover:text-[var(--color-brand-green-light)] transition-colors" data-testid="link-email-utility">
            info@ashpaintsllc.com
          </a>
        </div>
        <div className="hidden md:block text-[var(--color-brand-cream-2)]">
          Cleveland & Brunswick, OH
        </div>
      </div>

      {/* 2. Sticky Header */}
      <header className="sticky top-0 bg-[var(--color-brand-cream)]/95 backdrop-blur-sm z-40 border-b border-[var(--color-brand-cream-2)] transition-all duration-300">
        <div className="container mx-auto px-4 md:px-8 h-20 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2" data-testid="link-logo">
            <Paintbrush className="text-[var(--color-brand-green)]" size={28} />
            <span className="font-heading text-2xl tracking-wide text-[var(--color-brand-charcoal)] mt-1">
              ASH PAINTS LLC
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-medium text-[var(--color-brand-charcoal)] hover:text-[var(--color-brand-green)] relative group overflow-hidden"
                data-testid={`link-nav-${link.name.toLowerCase().replace(' ', '-')}`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--color-brand-green)] -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              </a>
            ))}
            <a
              href="#contact"
              className="bg-[var(--color-brand-green)] hover:bg-[var(--color-brand-green-light)] text-white px-5 py-2.5 rounded-sm font-semibold transition-all duration-200 hover:-translate-y-[1px]"
              data-testid="link-nav-cta"
            >
              Get a Free Estimate
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-[var(--color-brand-charcoal)] p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-[var(--color-brand-cream)] border-b border-[var(--color-brand-cream-2)] p-4 shadow-lg flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-semibold text-lg text-[var(--color-brand-charcoal)] p-2 border-b border-[var(--color-brand-cream-2)] last:border-0"
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-nav-${link.name.toLowerCase().replace(' ', '-')}`}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* 3. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-32 overflow-hidden" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 92%, 0 100%)' }}>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{ backgroundImage: 'url(/hero-bg.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-brand-charcoal)] via-[var(--color-brand-charcoal)]/80 to-transparent z-10" />
        
        <div className="container mx-auto px-4 md:px-8 relative z-20">
          <motion.div 
            className="max-w-2xl text-white"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6">
              <span className="w-12 h-1 bg-[var(--color-brand-green)]" />
              <span className="uppercase tracking-widest font-semibold text-sm text-[var(--color-brand-cream-2)]">Interior & Exterior Painting Professionals</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="font-heading text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-6">
              EVERY WALL, <span className="text-[var(--color-brand-green)]">DONE RIGHT</span> — INSIDE AND OUT.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-[var(--color-brand-cream-2)] mb-10 leading-relaxed max-w-xl">
              Ash Paints LLC is a Cleveland-area painting crew that treats prep work like it matters as much as the finish — because it does. Interiors, exteriors, and specialty coatings, handled clean and on schedule.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="bg-[var(--color-brand-green)] hover:bg-[var(--color-brand-green-light)] text-white px-8 py-4 rounded-sm font-semibold text-center transition-all duration-200 hover:-translate-y-[2px] shadow-lg"
                data-testid="link-hero-cta-primary"
              >
                Get a Free Estimate
              </a>
              <a 
                href="#gallery" 
                className="border-2 border-white hover:bg-white hover:text-[var(--color-brand-charcoal)] text-white px-8 py-4 rounded-sm font-semibold text-center transition-all duration-200"
                data-testid="link-hero-cta-secondary"
              >
                See Our Work
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services" className="py-24 md:py-32 bg-[var(--color-brand-cream)]">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <span className="uppercase tracking-widest font-bold text-sm text-[var(--color-brand-green)] block mb-3">What We Do</span>
            <h2 className="font-heading text-5xl md:text-6xl text-[var(--color-brand-charcoal)] mb-6">THREE TRADES, ONE CREW</h2>
            <p className="text-lg text-[var(--color-brand-ink-soft)]">
              From a single accent wall to a full exterior repaint to a coated trailer floor — same attention to prep, same clean lines.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {/* Service 1 */}
            <motion.div variants={fadeInUp} className="group cursor-pointer">
              <div className="relative mb-6 overflow-hidden rounded-sm bg-gray-200" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 88%)' }}>
                <img src="/interior-painting.png" alt="Interior Painting" className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-0 left-0 bg-[var(--color-brand-charcoal)] text-[var(--color-brand-green)] font-heading text-3xl px-4 py-2">
                  01
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[var(--color-brand-charcoal)] group-hover:text-[var(--color-brand-green)] transition-colors">Interior Painting</h3>
              <p className="text-[var(--color-brand-ink-soft)] mb-4 leading-relaxed">
                Accent walls, full rooms, trim, and cabinetry — sealed, taped, and protected so paint ends up on the wall, not the floor.
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 font-semibold text-[var(--color-brand-charcoal)] group-hover:text-[var(--color-brand-green)] transition-colors" data-testid="link-service-1">
                Request a quote <ArrowRight size={18} />
              </a>
            </motion.div>

            {/* Service 2 */}
            <motion.div variants={fadeInUp} className="group cursor-pointer">
              <div className="relative mb-6 overflow-hidden rounded-sm bg-gray-200" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 88%)' }}>
                <img src="/exterior-painting.png" alt="Exterior Painting" className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-0 left-0 bg-[var(--color-brand-charcoal)] text-[var(--color-brand-green)] font-heading text-3xl px-4 py-2">
                  02
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[var(--color-brand-charcoal)] group-hover:text-[var(--color-brand-green)] transition-colors">Exterior Painting</h3>
              <p className="text-[var(--color-brand-ink-soft)] mb-4 leading-relaxed">
                Siding, trim, and stone-adjacent surfaces prepped, taped, and coated to hold up against Ohio weather season after season.
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 font-semibold text-[var(--color-brand-charcoal)] group-hover:text-[var(--color-brand-green)] transition-colors" data-testid="link-service-2">
                Request a quote <ArrowRight size={18} />
              </a>
            </motion.div>

            {/* Service 3 */}
            <motion.div variants={fadeInUp} className="group cursor-pointer">
              <div className="relative mb-6 overflow-hidden rounded-sm bg-gray-200" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 88%)' }}>
                <img src="/specialty-coatings.png" alt="Specialty Coatings" className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-0 left-0 bg-[var(--color-brand-charcoal)] text-[var(--color-brand-green)] font-heading text-3xl px-4 py-2">
                  03
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[var(--color-brand-charcoal)] group-hover:text-[var(--color-brand-green)] transition-colors">Specialty Coatings</h3>
              <p className="text-[var(--color-brand-ink-soft)] mb-4 leading-relaxed">
                Trailer floors, garages, and utility surfaces finished with durable coatings built for daily wear and heavy use.
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 font-semibold text-[var(--color-brand-charcoal)] group-hover:text-[var(--color-brand-green)] transition-colors" data-testid="link-service-3">
                Request a quote <ArrowRight size={18} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. Our Work / Gallery Section */}
      <section id="gallery" className="py-24 md:py-32 bg-[var(--color-brand-cream-2)]">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div 
            className="mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
          >
            <span className="uppercase tracking-widest font-bold text-sm text-[var(--color-brand-green)] block mb-3">Our Work</span>
            <h2 className="font-heading text-5xl md:text-6xl text-[var(--color-brand-charcoal)]">RECENT JOBS, REAL RESULTS</h2>
          </motion.div>

          <div className="flex flex-col gap-24">
            {/* Row 1 */}
            <motion.div 
              className="flex flex-col md:flex-row items-center gap-10 md:gap-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <div className="w-full md:w-3/5">
                <div className="relative overflow-hidden shadow-xl" style={{ clipPath: 'polygon(3% 0, 100% 0, 97% 100%, 0 100%)' }}>
                  <img src="/gallery-exterior.png" alt="Exterior painting result" className="w-full h-[400px] md:h-[500px] object-cover" />
                </div>
              </div>
              <div className="w-full md:w-2/5">
                <span className="inline-block bg-[var(--color-brand-green)] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm mb-4">Recent Job</span>
                <h3 className="text-3xl font-bold text-[var(--color-brand-charcoal)] mb-4">A full exterior refresh</h3>
                <p className="text-[var(--color-brand-ink-soft)] text-lg leading-relaxed">
                  Siding, trim, and the transition to the stone base — prepped, taped, and coated to hold its color through Ohio's weather.
                </p>
              </div>
            </motion.div>

            {/* Row 2 */}
            <motion.div 
              className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <div className="w-full md:w-3/5">
                <div className="relative overflow-hidden shadow-xl" style={{ clipPath: 'polygon(3% 0, 100% 0, 97% 100%, 0 100%)' }}>
                  <img src="/gallery-trailer.png" alt="Epoxy trailer floor result" className="w-full h-[400px] md:h-[500px] object-cover" />
                </div>
              </div>
              <div className="w-full md:w-2/5">
                <span className="inline-block bg-[var(--color-brand-green)] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm mb-4">Recent Job</span>
                <h3 className="text-3xl font-bold text-[var(--color-brand-charcoal)] mb-4">Built to take a beating</h3>
                <p className="text-[var(--color-brand-ink-soft)] text-lg leading-relaxed">
                  A cargo trailer floor finished with a durable coating — smooth, sealed, and ready for daily loading and unloading.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Process Section */}
      <section id="process" className="bg-[var(--color-brand-charcoal)] text-white py-24 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            <motion.div 
              className="w-full lg:w-1/2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <div className="relative h-[500px] lg:h-[700px] w-full" style={{ clipPath: 'polygon(0 6%, 100% 0, 100% 100%, 0 94%)' }}>
                <img src="/process-prep.png" alt="Preparation work" className="w-full h-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-charcoal)]/80 to-transparent" />
              </div>
            </motion.div>
            
            <motion.div 
              className="w-full lg:w-1/2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <div className="mb-12">
                <span className="uppercase tracking-widest font-bold text-sm text-[var(--color-brand-green)] block mb-3">How We Work</span>
                <h2 className="font-heading text-5xl md:text-6xl">PREP FIRST. FINISH THAT LASTS.</h2>
              </div>
              
              <div className="flex flex-col">
                {[
                  { title: "Walkthrough & estimate", desc: "We look at the space in person, talk through color and finish, and send a straightforward quote." },
                  { title: "Protect & prep", desc: "Floors, fixtures, and landscaping get covered. Surfaces are cleaned, taped, and repaired before a drop of paint opens." },
                  { title: "Paint & coat", desc: "Clean lines, even coats, and the right product for the surface — whether that's a wall, siding, or a trailer floor." },
                  { title: "Final walkthrough", desc: "We walk the job with you before we call it done, so nothing gets missed." }
                ].map((step, i) => (
                  <motion.div key={i} variants={fadeInUp} className="flex gap-6 py-6 border-t border-[var(--color-brand-charcoal-2)] last:border-b">
                    <div className="font-heading text-5xl text-[var(--color-brand-green-light)] pt-1">
                      0{i + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                      <p className="text-[var(--color-brand-cream)]/70 leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Service Area Band */}
      <section id="area" className="bg-[var(--color-brand-green)] py-16 text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
            <div className="w-full lg:w-2/5 text-center lg:text-left">
              <h3 className="text-3xl font-bold mb-3 text-[var(--color-brand-charcoal)]">Proudly based in Cleveland, Ohio</h3>
              <p className="text-white/90 text-lg leading-relaxed">
                Serving Cleveland, Brunswick, and the surrounding Northeast Ohio area for interior, exterior, and specialty coating projects.
              </p>
            </div>
            <div className="w-full lg:w-3/5 flex flex-col sm:flex-row justify-around gap-8 text-center">
              <div>
                <div className="font-heading text-4xl mb-1 text-[var(--color-brand-charcoal)]">INTERIOR</div>
                <div className="text-sm font-medium text-white/90 uppercase tracking-wide">Rooms, trim & cabinetry</div>
              </div>
              <div>
                <div className="font-heading text-4xl mb-1 text-[var(--color-brand-charcoal)]">EXTERIOR</div>
                <div className="text-sm font-medium text-white/90 uppercase tracking-wide">Siding, trim & stone-adjacent</div>
              </div>
              <div>
                <div className="font-heading text-4xl mb-1 text-[var(--color-brand-charcoal)]">COATINGS</div>
                <div className="text-sm font-medium text-white/90 uppercase tracking-wide">Trailers, garages & floors</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Contact Section */}
      <section id="contact" className="py-24 md:py-32 bg-[var(--color-brand-cream)]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Contact Form */}
            <motion.div 
              className="w-full lg:w-3/5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
            >
              <div className="bg-[var(--color-brand-charcoal)] text-white p-8 md:p-12 shadow-2xl" style={{ clipPath: 'polygon(0 3%, 100% 0, 100% 97%, 0 100%)' }}>
                <h2 className="font-heading text-4xl md:text-5xl mb-3">GET A FREE ESTIMATE</h2>
                <p className="text-[var(--color-brand-cream-2)]/80 mb-8 text-lg">
                  Tell us about the space and we'll get back to you with next steps — usually within a day.
                </p>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white/80">Name</label>
                      <input 
                        {...register("name")}
                        className="w-full bg-[var(--color-brand-charcoal-2)] border border-white/10 p-3 rounded-sm text-white focus:outline-none focus:border-[var(--color-brand-green)] transition-colors"
                        placeholder="John Doe"
                        data-testid="input-contact-name"
                      />
                      {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white/80">Phone</label>
                      <input 
                        {...register("phone")}
                        className="w-full bg-[var(--color-brand-charcoal-2)] border border-white/10 p-3 rounded-sm text-white focus:outline-none focus:border-[var(--color-brand-green)] transition-colors"
                        placeholder="(216) 555-0142"
                        data-testid="input-contact-phone"
                      />
                      {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">Email</label>
                    <input 
                      {...register("email")}
                      type="email"
                      className="w-full bg-[var(--color-brand-charcoal-2)] border border-white/10 p-3 rounded-sm text-white focus:outline-none focus:border-[var(--color-brand-green)] transition-colors"
                      placeholder="john@example.com"
                      data-testid="input-contact-email"
                    />
                    {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">Project Type</label>
                    <select 
                      {...register("projectType")}
                      className="w-full bg-[var(--color-brand-charcoal-2)] border border-white/10 p-3 rounded-sm text-white focus:outline-none focus:border-[var(--color-brand-green)] transition-colors"
                      data-testid="select-contact-type"
                    >
                      <option value="">Select a project type...</option>
                      <option value="interior">Interior painting</option>
                      <option value="exterior">Exterior painting</option>
                      <option value="specialty">Specialty coating (trailer, garage, floor)</option>
                      <option value="unsure">Not sure yet</option>
                    </select>
                    {errors.projectType && <p className="text-red-400 text-sm mt-1">{errors.projectType.message}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">Project Details</label>
                    <textarea 
                      {...register("details")}
                      rows={4}
                      className="w-full bg-[var(--color-brand-charcoal-2)] border border-white/10 p-3 rounded-sm text-white focus:outline-none focus:border-[var(--color-brand-green)] transition-colors resize-none"
                      placeholder="Tell us a bit about what you need done..."
                      data-testid="input-contact-details"
                    ></textarea>
                    {errors.details && <p className="text-red-400 text-sm mt-1">{errors.details.message}</p>}
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={formStatus !== "idle"}
                    className="w-full bg-[var(--color-brand-green)] hover:bg-[var(--color-brand-green-light)] text-white font-bold py-4 rounded-sm transition-colors text-lg disabled:opacity-70 disabled:cursor-not-allowed"
                    data-testid="button-contact-submit"
                  >
                    {formStatus === "submitting" ? "Sending..." : formStatus === "success" ? "Request sent ✓" : "Request a Free Estimate"}
                  </button>
                </form>
              </div>
            </motion.div>
            
            {/* Contact Info Sidebar */}
            <motion.div 
              className="w-full lg:w-2/5 flex flex-col justify-center gap-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              {[
                { title: "Call or text", value: "(216) 555-0142", link: "tel:2165550142" },
                { title: "Email", value: "info@ashpaintsllc.com", link: "mailto:info@ashpaintsllc.com" },
                { title: "Service area", value: "Cleveland, Brunswick & Northeast Ohio", link: null },
                { title: "Estimates", value: "Free, no-obligation quotes on every project.", link: null },
              ].map((info, i) => (
                <motion.div key={i} variants={fadeInUp} className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-[var(--color-brand-charcoal)] rounded-sm flex items-center justify-center shrink-0">
                    <div className="w-3 h-3 rounded-full bg-[var(--color-brand-green)]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[var(--color-brand-ink-soft)] mb-1">{info.title}</h4>
                    {info.link ? (
                      <a href={info.link} className="text-xl font-bold text-[var(--color-brand-charcoal)] hover:text-[var(--color-brand-green)] transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-xl font-bold text-[var(--color-brand-charcoal)]">{info.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="bg-[var(--color-brand-charcoal-2)] border-t-4 border-[var(--color-brand-green)] text-white pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Paintbrush className="text-[var(--color-brand-green)]" size={24} />
                <span className="font-heading text-2xl tracking-wide mt-1">ASH PAINTS LLC</span>
              </div>
              <p className="text-white/70 mb-6 leading-relaxed">
                Interior, exterior, and specialty coating professionals serving Cleveland and Northeast Ohio.
              </p>
              <a href="tel:2165550142" className="text-xl font-bold hover:text-[var(--color-brand-green)] transition-colors">
                (216) 555-0142
              </a>
            </div>
            
            <div>
              <h4 className="font-heading text-xl mb-6 tracking-wide text-[var(--color-brand-cream-2)]">QUICK LINKS</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-white/70 hover:text-[var(--color-brand-green-light)] transition-colors inline-block" data-testid={`link-footer-${link.name.toLowerCase().replace(' ', '-')}`}>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-heading text-xl mb-6 tracking-wide text-[var(--color-brand-cream-2)]">SERVICE AREAS</h4>
              <ul className="space-y-3 text-white/70">
                <li>Cleveland</li>
                <li>Brunswick</li>
                <li>Northeast Ohio</li>
                <li className="pt-3 font-semibold text-white/90">Specialties:</li>
                <li>Interior Painting</li>
                <li>Exterior Painting</li>
                <li>Specialty Coatings</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
            <p>© {new Date().getFullYear()} Ash Paints LLC. All rights reserved.</p>
            <p className="font-medium">Licensed & Insured</p>
          </div>
        </div>
      </footer>
      
      <Toaster />
    </div>
  );
}
