const siteContent = {
  hero: {
    subtitle: 'Registered Yoga Teacher (RYT) · Vinyasa Yoga 500 Hours TTS',
    title: 'Shilpa — Yoga for Strength, Calm, and Grace',
    description:
      'Shilpa combines breath-led movement and intentional sequencing to help you feel stronger in body, steadier in mind, and more connected in everyday life.',
    ctaText: 'Book Your Intro Session',
    imageUrl:
      'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Shilpa in an elegant yoga asana with warm studio light'
  },
  about: {
    heading: 'A modern yoga practice rooted in tradition',
    text: 'As a certified Vinyasa teacher and Registered Yoga Teacher (RYT), Shilpa designs sessions for all levels—from first-time practitioners to regular yogis. Her classes prioritize alignment, mindful flow, and sustainable growth over quick intensity.'
  },
  services: [
    {
      title: 'Private 1:1 Yoga Coaching',
      description: 'Customized sessions for flexibility, mobility, breath-work, and posture correction.'
    },
    {
      title: 'Small Group Flow Classes',
      description: 'Theme-based group classes with balanced sequences for energy, strength, and release.'
    },
    {
      title: 'Prenatal & Postnatal Yoga',
      description: 'Gentle, guided movement to support mothers with safety-focused modifications.'
    },
    {
      title: 'Corporate Wellness Sessions',
      description: 'Desk-release mobility flows and stress-management practices for teams.'
    },
    {
      title: 'Beginner Foundations Program',
      description: 'A step-by-step introduction to asanas, breathing, and confidence-building routines.'
    },
    {
      title: 'Meditation & Breathwork',
      description: 'Pranayama and mindfulness methods to improve focus and emotional resilience.'
    }
  ],
  programs: [
    {
      title: '8-Week Strength & Flexibility Journey',
      description: 'Build core stability, improve hip and shoulder mobility, and track your progress weekly.'
    },
    {
      title: 'Morning Reset Ritual (4 Weeks)',
      description: 'Short, energizing flows to start the day with clarity and calm consistency.'
    },
    {
      title: 'Back Care & Posture Restoration',
      description: 'A focused program for reducing stiffness from desk work and improving spinal alignment.'
    },
    {
      title: 'Mind-Body Calm Series',
      description: 'Restorative flows plus guided relaxation for stress reduction and better sleep quality.'
    }
  ],
  testimonials: [
    {
      quote: 'After 6 weeks with Shilpa, my back pain reduced significantly and my posture improved at work.',
      by: 'Nidhi · Product Designer',
      featured: true
    },
    {
      quote: 'Her online sessions are incredibly engaging. I actually look forward to waking up early now!',
      by: 'Karan · Entrepreneur'
    },
    {
      quote: 'I loved her prenatal classes—clear cues, gentle pace, and so much emotional support.',
      by: 'Swati · New Mom'
    },
    {
      quote: 'Shilpa creates a non-judgmental space. I started as a complete beginner and now feel confident.',
      by: 'Rhea · Marketing Lead'
    },
    {
      quote: 'Our office team felt immediate benefits from the corporate sessions—less stiffness and better focus.',
      by: 'People Ops, Tech Firm',
      featured: true
    },
    {
      quote: 'The breathwork routines helped me manage anxiety and sleep better throughout the week.',
      by: 'Aman · Consultant'
    }
  ],
  contact: {
    heading: 'Let’s create your personal yoga path',
    text: 'Available for in-person classes in Bengaluru and online sessions worldwide.',
    email: 'hello@shilpayoga.com',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    ctaText: 'Send an Enquiry'
  }
};

const setText = (id, text) => {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
};

setText('hero-subtitle', siteContent.hero.subtitle);
setText('hero-title', siteContent.hero.title);
setText('hero-description', siteContent.hero.description);
setText('hero-cta', siteContent.hero.ctaText);

const heroImage = document.getElementById('hero-image');
heroImage.src = siteContent.hero.imageUrl;
heroImage.alt = siteContent.hero.imageAlt;

setText('about-heading', siteContent.about.heading);
setText('about-text', siteContent.about.text);

const servicesList = document.getElementById('services-list');
siteContent.services.forEach((service) => {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `<h3>${service.title}</h3><p>${service.description}</p>`;
  servicesList.appendChild(card);
});

const programsList = document.getElementById('programs-list');
siteContent.programs.forEach((program) => {
  const card = document.createElement('article');
  card.className = 'program-item';
  card.innerHTML = `<h3>${program.title}</h3><p>${program.description}</p>`;
  programsList.appendChild(card);
});

const testimonialsList = document.getElementById('testimonials-list');
siteContent.testimonials.forEach((testimonial) => {
  const card = document.createElement('article');
  card.className = testimonial.featured ? 'quote-card featured' : 'quote-card';
  card.innerHTML = `<p>“${testimonial.quote}”</p><p class="byline">${testimonial.by}</p>`;
  testimonialsList.appendChild(card);
});

setText('contact-heading', siteContent.contact.heading);
setText('contact-text', siteContent.contact.text);

const email = document.getElementById('contact-email');
email.textContent = siteContent.contact.email;
email.href = `mailto:${siteContent.contact.email}`;

const phone = document.getElementById('contact-phone');
phone.textContent = siteContent.contact.phone;
phone.href = `tel:${siteContent.contact.phone.replace(/\s+/g, '')}`;

setText('contact-location', siteContent.contact.location);

const contactButton = document.getElementById('contact-button');
contactButton.textContent = siteContent.contact.ctaText;
contactButton.href = `mailto:${siteContent.contact.email}`;

setText('footer-text', `© ${new Date().getFullYear()} Shilpa Yoga Space · All rights reserved.`);

const parallaxRoot = document.querySelector('.parallax-root');
const parallaxLayers = document.querySelectorAll('.parallax-layer');

if (parallaxRoot && parallaxLayers.length) {
  parallaxRoot.addEventListener('mousemove', (event) => {
    const rect = parallaxRoot.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    parallaxLayers.forEach((layer) => {
      const speed = Number(layer.dataset.speed || 10);
      const moveX = (x / rect.width) * speed;
      const moveY = (y / rect.height) * speed;
      layer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    });
  });

  parallaxRoot.addEventListener('mouseleave', () => {
    parallaxLayers.forEach((layer) => {
      layer.style.transform = 'translate3d(0, 0, 0)';
    });
  });
}
