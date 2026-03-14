"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboardTestimonial from "@/components/sections/hero/HeroBillboardTestimonial";
import AboutMetric from "@/components/sections/about/AboutMetric";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import TestimonialCardTwelve from "@/components/sections/testimonial/TestimonialCardTwelve";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { Award, CheckCircle, Shield, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="mediumSizeLargeTitles"
      background="none"
      cardStyle="outline"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          brandName="VÄRNA"
          navItems={[
            { name: "Concept", id: "concept" },
            { name: "Engagement", id: "engagement" },
            { name: "Excellence", id: "excellence" },
            { name: "Promise", id: "promise" }
          ]}
          button={{ text: "Demander une étude", href: "#contact" }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardTestimonial
          title="VÄRNA"
          description="Veiller sur ceux qui comptent."
          tag="Excellence en Gardiennage"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[{ text: "Découvrir Notre Service", href: "#concept" }]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/stylish-tattoed-blonde-female-t-shirt-jeans-embraces-two-cute-dogs_613910-1207.jpg"
          imageAlt="Chat luxe en repos - Sérénité Värna"
          mediaAnimation="slide-up"
          background={{ variant: "plain" }}
          testimonials={[]}
          useInvertedBackground={false}
          ariaLabel="Hero section - Värna luxury property and pet care"
          containerClassName="py-24 lg:py-32"
          titleClassName="text-6xl lg:text-7xl font-serif tracking-tight"
          descriptionClassName="text-2xl lg:text-3xl font-light italic"
          tagClassName="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background-accent/10 text-foreground"
          buttonContainerClassName="flex gap-4 mt-8"
          buttonClassName="px-8 py-3 rounded-lg font-semibold transition-all"
          mediaWrapperClassName="mt-12 lg:mt-16"
        />
      </div>

      <div id="concept" data-section="concept">
        <AboutMetric
          title="Une Présence Protectrice et Continue"
          metrics={[
            { icon: Shield, label: "Protection Intégrale", value: "24/7" },
            { icon: CheckCircle, label: "Expertise Certifiée", value: "ACACED" },
            { icon: Sparkles, label: "Service Premium", value: "Elite" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={true}
          ariaLabel="About concept section - Värna service excellence"
          containerClassName="py-20 lg:py-28"
          titleClassName="text-4xl lg:text-5xl font-serif mb-12"
          metricsContainerClassName="grid grid-cols-1 md:grid-cols-3 gap-8"
          metricCardClassName="p-8 border border-background-accent/20 rounded-lg bg-card/50"
          metricIconClassName="w-12 h-12 text-background-accent mb-4"
        />
      </div>

      <div id="engagement" data-section="engagement">
        <FeatureBento
          title="Notre Engagement Opérationnel"
          description="La Règle d'Or : L'audit de passation (H-1). La sécurité commence avant votre départ. Chaque mission Värna débute officiellement une heure avant votre envol pour un audit de passation rigoureux."
          features={[
            {
              title: "Audit Rigoureux",              description: "Maîtrise de chaque détail technique de votre propriété et de chaque besoin spécifique de vos animaux.",              bentoComponent: "icon-info-cards",              items: [
                { icon: CheckCircle, label: "Vérification Systématique", value: "Complète" },
                { icon: Shield, label: "Sécurité Absolue", value: "Garantie" }
              ]
            },
            {
              title: "Transition Invisible",              description: "Protocole exclusif assurant une prise en charge transparente et sécurisée.",              bentoComponent: "reveal-icon",              icon: Sparkles
            }
          ]}
          textboxLayout="split"
          animationType="blur-reveal"
          useInvertedBackground={false}
          ariaLabel="Operational commitment section"
          containerClassName="py-20 lg:py-28"
        />
      </div>

      <div id="excellence" data-section="excellence">
        <MetricCardThree
          title="L'Excellence des Profils"
          description="Des veilleurs de confiance, experts et bilingues. Nos collaborateurs sont sélectionnés pour leur discrétion, leur culture du service et leurs compétences certifiées."
          metrics={[
            { id: "expertise", icon: Award, title: "Expertise Certifiée", value: "Diplômés ACACED" },
            { id: "languages", icon: CheckCircle, title: "Multilingual", value: "English + Français" },
            { id: "continuity", icon: Shield, title: "Continuité Garantie", value: "Backup Permanent" },
            { id: "discretion", icon: Sparkles, title: "Discrétion Totale", value: "Confidentiel" }
          ]}
          textboxLayout="default"
          animationType="blur-reveal"
          useInvertedBackground={true}
          carouselMode="buttons"
          ariaLabel="Excellence profiles section"
          containerClassName="py-20 lg:py-28"
          textBoxTitleClassName="text-4xl lg:text-5xl font-serif mb-4"
          textBoxDescriptionClassName="text-lg text-foreground/80 mb-12"
          gridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        />
      </div>

      <div id="promise" data-section="promise">
        <FeatureBento
          title="La Promesse Värna"
          description="Un service sans concession, caractérisé par une présence continue, une transparence totale et un reporting d'élite."
          features={[
            {
              title: "Présence Continue",              description: "Votre domicile n'est jamais laissé sans surveillance. Une garde permanente assure la protection absolue.",              bentoComponent: "icon-info-cards",              items: [
                { icon: Shield, label: "24h/24", value: "Vigilance" },
                { icon: CheckCircle, label: "365 jours", value: "Année" }
              ]
            },
            {
              title: "Transparency & Reporting",              description: "Suivi quotidien détaillé où que vous soyez. Aucun frais caché, positionnement premium justifié.",              bentoComponent: "reveal-icon",              icon: Sparkles
            }
          ]}
          textboxLayout="split"
          animationType="blur-reveal"
          useInvertedBackground={false}
          ariaLabel="Promise section"
          containerClassName="py-20 lg:py-28"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            { id: "testimonial-1", name: "Madame de Fontaine", imageSrc: "http://img.b2bpic.net/free-photo/smiling-beautiful-middle-aged-business-woman_1262-3085.jpg", imageAlt: "professional headshot portrait confident" },
            { id: "testimonial-2", name: "Comte de Beaumont", imageSrc: "http://img.b2bpic.net/free-photo/front-view-business-woman-thinking_23-2148317340.jpg", imageAlt: "professional woman business portrait" },
            { id: "testimonial-3", name: "Marquis d'Auvergne", imageSrc: "http://img.b2bpic.net/free-photo/handsome-young-business-man-suit-grey-background_613910-15440.jpg", imageAlt: "professional man executive portrait" },
            { id: "testimonial-4", name: "Baroness von Schiller", imageSrc: "http://img.b2bpic.net/free-photo/smiling-middle-aged-business-leader-window_1262-5674.jpg", imageAlt: "professional business portrait diverse" },
            { id: "testimonial-5", name: "Prince de Rhône", imageSrc: "http://img.b2bpic.net/free-photo/man-portrait-posing-loft-modern-space_158595-5361.jpg", imageAlt: "professional executive portrait confident" },
            { id: "testimonial-6", name: "Duchesse de Savoie", imageSrc: "http://img.b2bpic.net/free-photo/young-woman-black-coat-using-phone_1303-29721.jpg", imageAlt: "professional woman portrait business" }
          ]}
          cardTitle="Témoignages de Confiance"
          cardTag="Nos clients satisfaits"
          cardTagIcon={Star}
          cardAnimation="blur-reveal"
          useInvertedBackground={true}
          ariaLabel="Customer testimonials"
          containerClassName="py-20 lg:py-28"
          cardTitleClassName="text-4xl lg:text-5xl font-serif mb-2"
          cardTagClassName="text-sm font-semibold text-background-accent mb-8"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Prenez Contact"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          title="Confiez-nous vos clés en toute confiance"
          description="Demandez une étude de mission personnalisée. Nos experts vous répondront dans les 24h pour discuter de vos besoins spécifiques et mettre en place le service Värna adapté à votre propriété et vos animaux."
          buttons={[
            { text: "Demander une étude de mission", href: "mailto:contact@varnacare.com" },
            { text: "Appeler nos experts", href: "tel:+33123456789" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          ariaLabel="Contact call to action"
          containerClassName="py-20 lg:py-28"
          titleClassName="text-4xl lg:text-5xl font-serif mb-4"
          descriptionClassName="text-lg text-foreground/80 mb-8"
          buttonContainerClassName="flex flex-col sm:flex-row gap-4 mt-8"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="VÄRNA"
          columns={[
            {
              title: "Service",              items: [
                { label: "Gardiennage de Propriété", href: "#concept" },
                { label: "Soin des Animaux", href: "#engagement" },
                { label: "Audit de Passation", href: "#excellence" }
              ]
            },
            {
              title: "Entreprise",              items: [
                { label: "À Propos de Värna", href: "#about" },
                { label: "Notre Équipe", href: "#team" },
                { label: "Nos Engagements", href: "#promise" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Mentions Légales", href: "#" },
                { label: "Politique de Confidentialité", href: "#" },
                { label: "Conditions Générales", href: "#" }
              ]
            }
          ]}
          copyrightText="© 2025 Värna | Portée par AB Conseils et Solutions | Excellence en Gardiennage"
        />
      </div>
    </ThemeProvider>
  );
}