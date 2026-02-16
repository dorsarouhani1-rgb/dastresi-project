 
 
//desktop-menu-hover
  const menus = document.querySelectorAll('.relative.group');

  menus.forEach(wrapper => {
    const parent = wrapper.querySelector('a');       
    const submenu = wrapper.querySelector('.submenu'); 

    if (!submenu) return; 

    wrapper.addEventListener('mouseenter', () => {
      submenu.classList.remove('hidden');                
      parent.classList.add('text-red-600', 'border-b-3');
    });

    wrapper.addEventListener('mouseleave', () => {
      submenu.classList.add('hidden');                  
      parent.classList.remove('text-red-600', 'border-b-3'); 
    });
  });

  

//mobile-menu-active

  const menuBtn = document.querySelector(".mobile-menu-btn");
const mobileMenu = document.querySelector(".submenu");
const submenus = document.querySelectorAll(".submenu-items");

function closeAllMenus() {
  mobileMenu.classList.add("hidden");

  submenus.forEach((submenu) => {
    submenu.classList.add("hidden");
  });
}

menuBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  mobileMenu.classList.toggle("hidden");
});

mobileMenu.addEventListener("click", function (e) {
  e.stopPropagation();
});

document.addEventListener("click", function () {
  closeAllMenus();
});

mobileMenu.addEventListener("mouseleave", function () {
  closeAllMenus();
});

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach((item) => {
  const link = item.querySelector(".menu-link");
  const submenu = item.querySelector(".submenu-items");

  link.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    submenu.classList.toggle("hidden");
  });
});





// advertisement-slider
document.addEventListener('DOMContentLoaded', function () {
  const swiper = new Swiper('.mySwiper', {
    direction: 'horizontal',      
    loop: true,                   
    autoplay: {
      delay: 4000,                
      disableOnInteraction: false, 
    },
    speed: 800,                   

    effect: 'fade',               
    fadeEffect: {
      crossFade: true             
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,          
    },

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    rtl: true,

  });
});


//off-products-timer
// تایمر ۱۲ ساعته (به ثانیه)
let timeLeft = 12 * 60 * 60; // 12 ساعت = 43200 ثانیه

const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const finishedEl = document.getElementById("timer-finished");

if (hoursEl && minutesEl && secondsEl) {
  function updateTimer() {
    if (timeLeft <= 0) {
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      finishedEl.classList.remove("hidden");
      clearInterval(timerInterval);
      return;
    }

    const hours = Math.floor(timeLeft / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;

    hoursEl.textContent = hours.toString().padStart(2, "0");
    minutesEl.textContent = minutes.toString().padStart(2, "0");
    secondsEl.textContent = seconds.toString().padStart(2, "0");

    timeLeft--;
  }

  updateTimer();

  const timerInterval = setInterval(updateTimer, 1000);
}


// categories-slider
document.addEventListener('DOMContentLoaded', function () {
  var swiper = new Swiper(".myCategory", {
    // پایه: موبایل خیلی کوچک
    slidesPerView: 4,
    spaceBetween: 12,

    breakpoints: {
      640: {                    // sm+
        slidesPerView: 5,
        spaceBetween: 14,
      },
      768: {                    // md+
        slidesPerView: 5,
        spaceBetween: 24,
      },
      1024: {                   // lg+ (دقیقاً ۶ تا)
        slidesPerView: 6,
        spaceBetween: 24,
      },
      1280: {                   // xl+
        slidesPerView: 6,
        spaceBetween: 28,
      },
      1536: {                   // 2xl+
        slidesPerView: 6,
        spaceBetween: 32,
      }
    },

    loop: true,

    autoplay: {
      delay: 2800,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    speed: 200,

    rtl: true,

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    loopedSlides: 10,

    observer: true,
    observeParents: true,
    observeSlideChildren: true,
  });

  window.addEventListener('load', function () {
    setTimeout(() => {
      swiper.update();
      swiper.autoplay.start();
    }, 500);
  });
});


//new-slider
document.addEventListener('DOMContentLoaded', function () {
  var swiper = new Swiper(".myNew", {
    // پایه: موبایل خیلی کوچک
    slidesPerView: 4,
    spaceBetween: 3,

    breakpoints: {
      640: {                    // sm+
        slidesPerView: 4,
        spaceBetween: 3,
      },
      768: {                    // md+
        slidesPerView: 4,
        spaceBetween: 4,
      },
      1024: {                   // lg+ (دقیقاً ۶ تا)
        slidesPerView: 4,
        spaceBetween: 4,
      },
      1280: {                   // xl+
        slidesPerView: 4,
        spaceBetween: 8,
      },
      1536: {                   // 2xl+
        slidesPerView: 4,
        spaceBetween: 8,
      }
    },

    loop: true,

    autoplay: {
      delay: 2800,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    speed: 200,

    rtl: true,

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    loopedSlides: 10,

    observer: true,
    observeParents: true,
    observeSlideChildren: true,
  });

  window.addEventListener('load', function () {
    setTimeout(() => {
      swiper.update();
      swiper.autoplay.start();
    }, 500);
  });
});


//popular-brands-slider
document.addEventListener('DOMContentLoaded', function () {
  var swiper = new Swiper(".myBrands", {
    // پایه: موبایل خیلی کوچک
    slidesPerView: 6,
    spaceBetween: 12,

    breakpoints: {
      640: {                    // sm+
        slidesPerView: 6,
        spaceBetween: 14,
      },
      768: {                    // md+
        slidesPerView: 6,
        spaceBetween: 24,
      },
      1024: {                   // lg+ (دقیقاً ۶ تا)
        slidesPerView: 6,
        spaceBetween: 24,
      },
      1280: {                   // xl+
        slidesPerView: 6,
        spaceBetween: 28,
      },
      1536: {                   // 2xl+
        slidesPerView: 6,
        spaceBetween: 32,
      }
    },

    loop: true,

    autoplay: {
      delay: 2800,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },

    speed: 200,

    rtl: true,

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    loopedSlides: 10,

    observer: true,
    observeParents: true,
    observeSlideChildren: true,
  });

  window.addEventListener('load', function () {
    setTimeout(() => {
      swiper.update();
      swiper.autoplay.start();
    }, 500);
  });
});



//latest-articles-slider
var swiper = new Swiper(".myArticles", {
  // تعداد همزمان در دسکتاپ
  slidesPerView: 2,
  spaceBetween: 24,           

  // responsive
  breakpoints: {
    640: {                    // sm+
        slidesPerView: 2,
        spaceBetween: 14,
      },
      768: {                    // md+
        slidesPerView: 3,
        spaceBetween: 24,
      },
    1024: {
      slidesPerView: 4,
      spaceBetween: 24,
    },
    1280: {
      slidesPerView: 4,
      spaceBetween: 28,
    }
  },

  loop: true,

  // اتوپلی: یک به یک حرکت کنه (مثل قبلی‌ها)
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },

  speed: 200,

  // Pagination 
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  

 

  rtl: true,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  observer: true,
  observeParents: true,
});


//back-to-top-button
const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.remove('opacity-0', 'invisible');
      backToTopBtn.classList.add('opacity-100', 'visible');
    } else {
      backToTopBtn.classList.add('opacity-0', 'invisible');
      backToTopBtn.classList.remove('opacity-100', 'visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'  
    });
  });



  // about-slider
document.addEventListener('DOMContentLoaded', function () {
  var swiper = new Swiper(".myAbout", {
    slidesPerView: 2,
    spaceBetween: 12,

    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 14,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 24,
      },
      1280: {
        slidesPerView: 2,
        spaceBetween: 28,
      },
      1536: {
        slidesPerView: 2,
        spaceBetween: 32,
      }
    },

    loop: true,

    autoplay: {
      delay: 3500,               
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
      waitForTransition: true,   
    },

    speed: 100,                   

    cssMode: true,                

    rtl: true,

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    loopedSlides: 10,

    observer: true,
    observeParents: true,
    observeSlideChildren: true,
  });


  window.addEventListener('load', function () {
    setTimeout(() => {
      swiper.update();
      swiper.autoplay.start();
    }, 500);
  });
});