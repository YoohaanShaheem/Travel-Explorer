const fullName = document.getElementById("name");

const emailAddress = document.getElementById( "email" );
const emailError = document.getElementById( "email-err" );

const theForm = document.getElementById("form");
const thankYouMsg = document.getElementById("thankyou");

const hero = document.getElementById('hero');


if (fullName) {
  
  fullName.addEventListener( "input", function () {
    this.value = this.value.replace( /[^a-zA-Z\s\-'.]/g, "" );
  } );
  
}

if (emailAddress && emailError) {
  
  emailAddress.addEventListener( "blur", function () {
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if ( this.value !== "" && !emailPattern.test(this.value) ) {
      
      emailError.textContent = "Please enter a valid email (e.g., name@example.com).";
      this.style.borderColor = "red";
      
    } else {
      
      emailError.textContent = "";
      this.style.borderColor = "";
      
    }
    
} );

}


if (theForm && thankYouMsg) {
  
  theForm.addEventListener( "submit", function (event) {
    
    event.preventDefault();
    
    thankYouMsg.style.display = "block";
    
    const userName = fullName.value.trim();
    thankYouMsg.textContent = `Thank you, ${userName}! Your form has been successfully submitted.`;
    
    theForm.reset();
    
  } );
  
}



if (hero) {
  // Update these paths to match your exact image filenames (no "../")
  const heroImages = [
    '../assets/images/Hero_1.png',
    '../assets/images/Hero_2.png',
    '../assets/images/Hero_3.png',
    '../assets/images/Hero_4.png',
    '../assets/images/Hero_5.png'
  ];

  heroImages.forEach((src) => {
    const img = new Image();
    img.src = src.replace('../', '');
  });

  let currentIndex = 0;

  setInterval(() => {
    // 1. Fade current image out
    hero.style.setProperty('--hero-opacity', '0');

    // 2. Wait for fade-out (800ms), swap image, then fade back in
    setTimeout(() => {
      currentIndex = (currentIndex + 1) % heroImages.length;
      hero.style.setProperty('--hero-bg', `url('${heroImages[currentIndex]}')`);
      hero.style.setProperty('--hero-opacity', '1');
    }, 800);
  }, 5000);
}

const destSelect = document.getElementById('dest-select');

if (destSelect) {
  const params = new URLSearchParams(window.location.search);
  const selectedDest = params.get('dest');

  if (selectedDest) {
    destSelect.value = selectedDest;
  }
}

const themeToggle = document.getElementById('theme-toggle');

if (themeToggle) {
  // Set initial icon based on the class already applied in <head>
  if (document.documentElement.classList.contains('dark-mode')) {
    themeToggle.textContent = '☀️';
  }

  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark-mode');
    const isDark = document.documentElement.classList.contains('dark-mode');

    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('terratrail-theme', isDark ? 'dark' : 'light');
  });
}




console.log("works fine!");