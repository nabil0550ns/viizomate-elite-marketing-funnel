gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Extreme Cursor Interaction 
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.05 });
        gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.3 });
    });

    const interactiveElements = document.querySelectorAll('a, button, .card-3d, input, textarea, .faq-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(follower, { scale: 1.5, borderColor: '#ffd700', backgroundColor: 'rgba(255, 215, 0, 0.1)' });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(follower, { scale: 1, borderColor: '#00ff88', backgroundColor: 'transparent' });
        });
    });

    // 2. Dynamic Wave Text Generator
    const waveElements = document.querySelectorAll('.wave-text');
    waveElements.forEach(el => {
        const text = el.innerText;
        el.innerHTML = ''; 
        text.split('').forEach((char, i) => {
            const span = document.createElement('span');
            span.innerText = char === ' ' ? '\u00A0' : char; 
            span.classList.add('wave-char');
            span.style.animationDelay = `${i * 0.1}s`; 
            el.appendChild(span);
        });
    });

    // 3. Rotating Words Logic (Hero)
    const words = document.querySelectorAll('.slide-word');
    let currentWordIndex = 0;

    setInterval(() => {
        words[currentWordIndex].classList.remove('active');
        currentWordIndex = (currentWordIndex + 1) % words.length;
        words[currentWordIndex].classList.add('active');
    }, 2500); 

    // 4. Hero Stagger Reveal
    gsap.from(".gsap-reveal", {
        y: 80,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "elastic.out(1, 0.5)", 
        delay: 0.2
    });

    // 5. General Scroll Fade Ups (Cards, Headers)
    const scrollElements = document.querySelectorAll('.gsap-up');
    scrollElements.forEach((el) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
            },
            y: 100,
            opacity: 0,
            rotationX: 10, 
            duration: 1,
            ease: "power3.out"
        });
    });

    // 6. Split Layout Slides (Solutions Section)
    gsap.from(".gsap-slide-right", {
        scrollTrigger: { trigger: ".split-layout", start: "top 80%" },
        x: -50, opacity: 0, duration: 1, ease: "power3.out"
    });
    gsap.from(".gsap-slide-left", {
        scrollTrigger: { trigger: ".split-layout", start: "top 80%" },
        x: 50, opacity: 0, duration: 1, ease: "power3.out"
    });

    // 7. Timeline / Process Stagger
    gsap.from(".gsap-fade", {
        scrollTrigger: { trigger: ".timeline", start: "top 75%" },
        opacity: 0, x: -30, duration: 0.8, stagger: 0.3, ease: "power2.out"
    });

    // 8. Multi-Step Form Logic
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const progressBar = document.getElementById('form-progress');
    const form = document.getElementById('beautiful-case-form');

    nextBtn.addEventListener('click', () => {
        gsap.to(step1, { opacity: 0, x: -50, duration: 0.3, onComplete: () => {
            step1.classList.remove('active');
            step2.classList.add('active');
            gsap.fromTo(step2, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.4 });
        }});
        progressBar.style.width = '100%';
        progressBar.style.backgroundColor = '#00ff88'; 
    });

    prevBtn.addEventListener('click', () => {
        gsap.to(step2, { opacity: 0, x: 50, duration: 0.3, onComplete: () => {
            step2.classList.remove('active');
            step1.classList.add('active');
            gsap.fromTo(step1, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.4 });
        }});
        progressBar.style.width = '50%';
        progressBar.style.backgroundColor = '#ffd700'; 
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        step2.innerHTML = `
            <h3 class="text-center highlight" style="font-size:2.5rem; animation: pulseGlow 1s infinite alternate;">Blueprint Locked!</h3>
            <p class="text-center arabic-text" dir="rtl" style="font-size:1.2rem; margin-top:1rem;">تم الاستلام. سنصنع العظمة معاً.</p>
        `;
        document.querySelector('.scanner-line').style.backgroundColor = '#ffd700'; 
    });
});