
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

// تابع بستن کل منو + همه ساب‌منوها
function closeAllMenus() {
  mobileMenu.classList.add("hidden");

  submenus.forEach((submenu) => {
    submenu.classList.add("hidden");
  });
}

// باز و بسته شدن منوی اصلی
menuBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  mobileMenu.classList.toggle("hidden");
});

// جلوگیری از بسته شدن وقتی داخل منو کلیک می‌شود
mobileMenu.addEventListener("click", function (e) {
  e.stopPropagation();
});

// بستن منو با کلیک بیرون
document.addEventListener("click", function () {
  closeAllMenus();
});

// بستن منو وقتی موس خارج شد
mobileMenu.addEventListener("mouseleave", function () {
  closeAllMenus();
});

// ساب‌منوها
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






