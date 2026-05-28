const links = document.querySelectorAll('.nav-link, .dropdown-item');
const dropdownToggle = document.getElementById('dropdown-toggle');
const dropdownMenu = document.querySelector('.dropdown-menu');

const homeOthersBlock = document.getElementById('home-others-block');
const homeMyBlock = document.getElementById('home-my-block');
const profileBlock = document.getElementById('profile-block');
const messagesBlock = document.getElementById('messages-block');
const settingsBlock = document.getElementById('settings-block');
const logoutBlock = document.getElementById('logout-block');

// Открытие и закрытие выпадающего списка Главной
dropdownToggle.addEventListener('click', function(event) {
  event.preventDefault();
  dropdownMenu.classList.toggle('show');
});

// Закрытие выпадающего списка, если кликнули в другом месте экрана
window.addEventListener('click', function(event) {
  if (!event.target.matches('#dropdown-toggle')) {
    dropdownMenu.classList.remove('show');
  }
});

links.forEach(link => {
  link.addEventListener('click', function(event) {
    event.preventDefault(); 
    
    // Если кликнули по самому переключателю Главной, вкладки не переключаем
    if (this.id === 'dropdown-toggle') return;

    switchTab(this);
  });
});

function switchTab(activeLink) {
  // Снимаем класс active со всех обычных ссылок меню
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  
  // Если кликнули по элементу внутри выпадающего списка, делаем активной саму кнопку "Главная"
  if (activeLink.classList.contains('dropdown-item')) {
    dropdownToggle.classList.add('active');
  } else {
    activeLink.classList.add('active');
  }

  const target = activeLink.getAttribute('data-target');
  
  homeOthersBlock.classList.remove('visible');
  homeMyBlock.classList.remove('visible');
  profileBlock.classList.remove('visible');
  messagesBlock.classList.remove('visible');
  settingsBlock.classList.remove('visible');
  logoutBlock.classList.remove('visible');
  
  if (target === 'home-others') {
    homeOthersBlock.classList.add('visible');
  } else if (target === 'home-my') {
    homeMyBlock.classList.add('visible');
  } else if (target === 'profile') {
    profileBlock.classList.add('visible');
  } else if (target === 'messages') {
    messagesBlock.classList.add('visible');
  } else if (target === 'settings') {
    settingsBlock.classList.add('visible');
  } else if (target === 'logout') {
    logoutBlock.classList.add('visible');
  }
}

const carousel = document.getElementById('carousel');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

nextBtn.addEventListener('click', () => {
  carousel.scrollLeft += carousel.offsetWidth;
});

prevBtn.addEventListener('click', () => {
  carousel.scrollLeft -= carousel.offsetWidth;
});

document.getElementById('logout-yes').addEventListener('click', function() {
  window.location.reload();
});

document.getElementById('logout-no').addEventListener('click', function() {
  const othersLink = document.getElementById('link-others');
  switchTab(othersLink);
});

const fileInput = document.getElementById('file-input');
const avatarPreview = document.getElementById('avatar-preview');
const placeholderText = document.getElementById('placeholder-text');

fileInput.addEventListener('change', function() {
  const file = this.files;
  if (file) {
    const reader = new FileReader();
    reader.addEventListener('load', function() {
      avatarPreview.setAttribute('src', this.result);
      avatarPreview.style.display = 'block';
      placeholderText.style.display = 'none';
    });
    reader.readAsDataURL(file);
  }
});

document.getElementById('save-password-btn').addEventListener('click', function() {
  const passwordInput = document.getElementById('user-password');
  if (passwordInput.value.trim() !== '') {
    alert('Пароль успешно обновлен!');
    passwordInput.value = '';
  } else {
    alert('Пожалуйста, введите пароль.');
  }
});