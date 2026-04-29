// ===== SIDEBAR TOGGLE (Desktop) =====
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const toggleBtn = sidebar.querySelector('.sidebar-toggle i');
  
  sidebar.classList.toggle('collapsed');
  
  if (sidebar.classList.contains('collapsed')) {
    toggleBtn.classList.remove('fa-chevron-left');
    toggleBtn.classList.add('fa-chevron-right');
  } else {
    toggleBtn.classList.remove('fa-chevron-right');
    toggleBtn.classList.add('fa-chevron-left');
  }
}

// ===== MOBILE SIDEBAR TOGGLE =====
function toggleMobileSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('active');
}

// Close sidebar when clicking a link (Mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 992) {
      document.getElementById('sidebar').classList.remove('active');
    }
  });
});

// Close mobile sidebar when clicking outside
document.addEventListener('click', (e) => {
  const sidebar = document.getElementById('sidebar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  
  if (window.innerWidth <= 992 && 
      !sidebar.contains(e.target) && 
      !mobileToggle.contains(e.target) &&
      sidebar.classList.contains('active')) {
    sidebar.classList.remove('active');
  }
});

// ===== ACTIVE LINK HIGHLIGHT ON SCROLL =====
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links li a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').includes(current)) {
      link.classList.add('active');
    }
  });
});

// ===== CONTACT FORM HANDLER =====
function handleSubmit(e) {
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalHTML = submitBtn.innerHTML;
  
  // Show loading state
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  
  // Formspree will handle the rest via form action
  // We just let the form submit naturally
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalHTML;
  }, 3000); // Re-enable after 3 seconds (Formspree redirect time)
}

// ===== DYNAMIC ROLE TEXT IN SIDEBAR =====
const roleText = document.querySelector('.role-text');
const roles = ['Full-Stack Developer', 'UI/UX Designer'];
let roleIndex = 0;

function rotateRole() {
  if (!roleText) return;
  roleText.classList.add('changing');
  
  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleText.textContent = roles[roleIndex];
    roleText.classList.remove('changing');
  }, 400);
}

if (roleText) {
  setInterval(rotateRole, 2500);
}

// ===== FLOWING TEXT ANIMATION FOR HOME PAGE =====
// ⚠️ YOUR EXACT CODE - UNCHANGED ⚠️
const flowingText = document.querySelector('.flowing-text .text-wrapper');
const texts = ['Full-Stack Developer', 'UI/UX Designer'];
let textIndex = 0;
let isAnimating = false;

function createFlowingText(text) {
  return text.split('').map((char, index) => 
    `<span class="letter" style="--char-index: ${index}">${char}</span>`
  ).join('');
}

function animateFlowingText() {
  if (isAnimating) return;
  isAnimating = true;
  
  // Fade out current text
  const currentLetters = flowingText.querySelectorAll('.letter');
  currentLetters.forEach((letter, index) => {
    setTimeout(() => {
      letter.classList.add('fade-out');
    }, index * 30);
  });
  
  // After fade out, change text and fade in
  setTimeout(() => {
    textIndex = (textIndex + 1) % texts.length;
    flowingText.innerHTML = createFlowingText(texts[textIndex]);
    isAnimating = false;
  }, 1000);
}

// Start animation after page load
setTimeout(() => {
  setInterval(animateFlowingText, 4000); // Change text every 4 seconds
}, 2000);

// ===== CERTIFICATE SIDEBAR CONTROLS =====
function openCertSidebar(imagePath) {
  const certSidebar = document.getElementById('certSidebar');
  const certImage = document.getElementById('certImage');
  const overlay = document.getElementById('certOverlay');
  
  if (!certSidebar || !certImage || !overlay) {
    console.error('Certificate sidebar elements not found!');
    return;
  }
  
  certImage.src = imagePath;
  certImage.alt = 'Certificate';
  
  certSidebar.classList.add('active');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCertSidebar() {
  const certSidebar = document.getElementById('certSidebar');
  const overlay = document.getElementById('certOverlay');
  
  if (!certSidebar || !overlay) return;
  
  certSidebar.classList.remove('active');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Close when clicking overlay
document.addEventListener('click', (e) => {
  if (e.target.id === 'certOverlay') {
    closeCertSidebar();
  }
});

// Close on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCertSidebar();
});
// ===== CERTIFICATE SLIDER SYSTEM =====
let certificates = [];
let currentCertIndex = 0;

// Open with multiple images
function openCertSidebar(...images) {
  const certSidebar = document.getElementById('certSidebar');
  const certImage = document.getElementById('certImage');
  const overlay = document.getElementById('certOverlay');

  if (!certSidebar || !certImage || !overlay) return;

  certificates = images; // store all images
  currentCertIndex = 0;

  updateCertificate();

  certSidebar.classList.add('active');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Update image + counter
function updateCertificate() {
  const certImage = document.getElementById('certImage');
  const certCounter = document.getElementById('certCounter');

  certImage.src = certificates[currentCertIndex];

  certCounter.textContent = `${currentCertIndex + 1} / ${certificates.length}`;
}

// Next / Previous buttons
function changeCertificate(direction) {
  if (certificates.length === 0) return;

  currentCertIndex += direction;

  if (currentCertIndex < 0) {
    currentCertIndex = certificates.length - 1;
  } else if (currentCertIndex >= certificates.length) {
    currentCertIndex = 0;
  }

  updateCertificate();
}
// ===== INITIALIZE =====
window.addEventListener('load', () => {
  if (navLinks.length > 0) {
    navLinks[0].classList.add('active');
  }
});