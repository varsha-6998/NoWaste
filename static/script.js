const sections = {
  home: document.getElementById('home-section'),
  donate: document.getElementById('donate-section'),
  about: document.getElementById('about-section'),
  login: document.getElementById('login-section'),
};

const navHome = document.getElementById('nav-home');
const navDonate = document.getElementById('nav-donate');
const navAbout = document.getElementById('nav-about');
const navLogin = document.getElementById('nav-login');

const postsContainer = document.getElementById('posts-container');

const donateLoginDiv = document.getElementById('donate-login');
const donateFormContainer = document.getElementById('donate-form-container');
const donorNameSpan = document.getElementById('donor-name');

const donateLoginBtn = document.getElementById('donate-login-btn');
const donateUsernameInput = document.getElementById('donate-username');

const donateForm = document.getElementById('donate-form');
const foodImageInput = document.getElementById('food-image');

let loggedInUser = null;
let posts = [];

function showSection(section) {
  Object.values(sections).forEach(sec => sec.classList.remove('active'));
  sections[section].classList.add('active');
}

navHome.addEventListener('click', e => {
  e.preventDefault();
  showSection('home');
  renderPosts();
});
navDonate.addEventListener('click', e => {
  e.preventDefault();
  showSection('donate');
  if (loggedInUser) {
    donateLoginDiv.style.display = 'none';
    donateFormContainer.style.display = 'block';
    donorNameSpan.textContent = loggedInUser;
  } else {
    donateLoginDiv.style.display = 'block';
    donateFormContainer.style.display = 'none';
  }
});
navAbout.addEventListener('click', e => {
  e.preventDefault();
  showSection('about');
});
navLogin.addEventListener('click', e => {
  e.preventDefault();
  showSection('login');
});

donateLoginBtn.addEventListener('click', () => {
  const username = donateUsernameInput.value.trim();
  if (!username) {
    alert('Please enter your name');
    return;
  }
  loggedInUser = username;
  donateLoginDiv.style.display = 'none';
  donateFormContainer.style.display = 'block';
  donorNameSpan.textContent = username;
});

donateForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!foodImageInput.files[0]) {
    alert('Please upload a food image');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(event) {
    const imageSrc = event.target.result;
    const item = document.getElementById('item').value.trim();
    const quantity = document.getElementById('quantity').value.trim();
    const address = document.getElementById('address').value.trim();
    const useBefore = document.getElementById('use-before').value;

    if (!item || !quantity || !address || !useBefore) {
      alert('Please fill all fields');
      return;
    }

    const post = {
      user: loggedInUser,
      item,
      quantity,
      address,
      use_before: useBefore,
      image: imageSrc
    };

    posts.unshift(post);
    alert('Donation posted!');

    donateForm.reset();
    foodImageInput.value = '';
    showSection('home');
    renderPosts();
  };
  reader.readAsDataURL(foodImageInput.files[0]);
});

function renderPosts() {
  if (posts.length === 0) {
    postsContainer.innerHTML = '<p>No posts yet.</p>';
    return;
  }

  postsContainer.innerHTML = '';

  posts.forEach(post => {
    const div = document.createElement('div');
    div.className = 'post-card';

    div.innerHTML = `
      <img src="${post.image}" alt="${post.item}" />
      <h3>${post.item}</h3>
      <p><b>Quantity:</b> ${post.quantity}</p>
      <p><b>Address:</b> ${post.address}</p>
      <p><b>Use Before:</b> ${post.use_before}</p>
      <p><b>Donor:</b> ${post.user}</p>
    `;
    postsContainer.appendChild(div);
  });
}

// Show home page on load
showSection('home');
renderPosts();
