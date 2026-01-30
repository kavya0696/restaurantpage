// Rotating quotes for hero section
const quotes = [
  { main: "Every Bite Tells a Story of Excellence", sub: "Where Passion Meets Flavor, and Memories Are Made" },
  { main: "Taste the Difference of Pure Perfection", sub: "Crafted with Love, Served with Pride" },
  { main: "Your Journey to Culinary Bliss Starts Here", sub: "Experience Fine Dining Like Never Before" },
  { main: "Indulge in Extraordinary Flavors", sub: "Where Every Dish is a Masterpiece" },
  { main: "Elevate Your Dining Experience", sub: "Celebrate Life's Moments with Us" }
];

let quoteIndex = 0;
function rotateQuotes() {
  const quoteEl = document.getElementById('quote');
  const taglineEl = document.getElementById('tagline');
  
  if (quoteEl && taglineEl) {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    const current = quotes[quoteIndex];
    
    // Fade out
    quoteEl.style.opacity = '0';
    taglineEl.style.opacity = '0';
    
    setTimeout(() => {
      quoteEl.textContent = current.main;
      taglineEl.textContent = current.sub;
      quoteEl.style.transition = 'opacity 0.8s ease-in';
      taglineEl.style.transition = 'opacity 0.8s ease-in';
      quoteEl.style.opacity = '1';
      taglineEl.style.opacity = '1';
    }, 400);
  }
}

// Rotate quotes every 6 seconds
setInterval(rotateQuotes, 6000);

function validateForm(){
  let name=document.getElementById("name").value.trim();
  let email=document.getElementById("email").value.trim();
  let phone=document.getElementById("phone").value.trim();
  let msg=document.getElementById("message").value.trim();

  if(name===""||email===""||phone===""||msg===""){
    alert("All fields are required");
    return false;
  }

  if(!email.includes("@") || !email.includes(".")){
    alert("Enter a valid email address");
    return false;
  }

  if(phone.length<10){
    alert("Phone must be at least 10 digits");
    return false;
  }

  alert("Thank you! Your reservation has been submitted successfully. We look forward to your visit!");
  return true;
}

// Smooth scroll for navigation
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href.startsWith('#')){
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) target.scrollIntoView({behavior:'smooth'});
    }
  });
});

// Add fade-in animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries){
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.animation = 'fadeIn 0.6s ease-in forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .gallery img').forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});

// Add fade-in keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);