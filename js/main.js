/* ============================================
   FitLife - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Menu Toggle ---
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Back to Top Button ---
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Newsletter Form ---
  const newsletterForm = document.getElementById('newsletterForm');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const input = this.querySelector('input[type="email"]');
      if (input && input.value.trim()) {
        const btn = this.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Subscribed!';
        btn.style.background = '#2e7d32';
        input.value = '';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
        }, 2500);
      }
    });
  }

  // --- BMI Calculator ---
  const bmiCalculate = document.getElementById('bmiCalculate');
  const bmiResult = document.getElementById('bmiResult');
  const bmiHeight = document.getElementById('bmiHeight');
  const bmiWeight = document.getElementById('bmiWeight');

  if (bmiCalculate && bmiResult) {
    bmiCalculate.addEventListener('click', () => {
      const height = parseFloat(bmiHeight?.value);
      const weight = parseFloat(bmiWeight?.value);

      if (!height || !weight || height < 100 || height > 250 || weight < 30 || weight > 300) {
        bmiResult.textContent = 'Please enter valid height (100-250 cm) and weight (30-300 kg).';
        bmiResult.className = 'bmi-result show overweight';
        return;
      }

      const heightInM = height / 100;
      const bmi = (weight / (heightInM * heightInM)).toFixed(1);
      let category, cssClass;

      if (bmi < 18.5) {
        category = 'Underweight';
        cssClass = 'underweight';
      } else if (bmi < 25) {
        category = 'Normal Weight';
        cssClass = 'normal';
      } else if (bmi < 30) {
        category = 'Overweight';
        cssClass = 'overweight';
      } else {
        category = 'Obese';
        cssClass = 'obese';
      }

      bmiResult.textContent = `Your BMI: ${bmi} — ${category}`;
      bmiResult.className = `bmi-result show ${cssClass}`;
    });
  }

  // --- Scroll Animations ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(
    '.feature-card, .diet-card, .tip-card, .blog-card, .testimonial-card, .step, .value-card'
  ).forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all .6s ease';
    observer.observe(el);
  });

});
