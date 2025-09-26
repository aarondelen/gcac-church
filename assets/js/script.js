// ! ANIMATE ON SCROLL CONFIGURATION ======================================================
document.addEventListener("DOMContentLoaded", () => {
  AOS.init({
      // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
      offset: 100, // offset (in px) from the original trigger point
      delay: 0, // values from 0 to 3000, with step 50ms
      duration: 900, // values from 0 to 3000, with step 50ms
      easing: 'ease', // default easing for AOS animations
      once: false, // whether animation should happen only once - while scrolling down
      mirror: false, // whether elements should animate out while scrolling past them
      anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation
    
    });

// ! RIPPLE BUTTON EFFECT
    document.querySelectorAll('.ripple').forEach(button => {
      button.addEventListener('click', function (e) {
        const circle = document.createElement('span');
        const diameter = Math.max(this.clientWidth, this.clientHeight);
        const rect = this.getBoundingClientRect();

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${e.clientX - rect.left - diameter / 2}px`;
        circle.style.top = `${e.clientY - rect.top - diameter / 2}px`;
        circle.classList.add('ripple-effect');

        this.appendChild(circle);

        circle.addEventListener('animationend', () => {
          circle.remove();
        });
      });
    });

// ! SCROLL UP FUNCTION
  const scrollUp = () =>{
    const scrollUp = document.getElementById('scroll-up')
      // When the scroll is higher than 350 viewport height, add the show-scroll class to the a tag with the scrollup class
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
              : scrollUp.classList.remove('show-scroll')
  }
  window.addEventListener('scroll', scrollUp)

  // ! MEDIA SECTION - PAGINATION | FILTERING ================================================
const pagination = document.getElementById("pagination");

    if (pagination) {
      pagination.addEventListener("click", function (e) {
        if (e.target.tagName === "A" || e.target.closest("li")) {
          // Add fade-out to current items
          const items = document.querySelectorAll(".gallery-item");
          items.forEach(item => item.classList.add("fade-out"));

          // Delay for fade effect before loading next content
          setTimeout(() => {
            // Scroll to top of gallery
            const gallery = document.getElementById("gallery");
            if (gallery) {
              const galleryTop = gallery.offsetTop;
              window.scrollTo({
                top: galleryTop - 100,
                behavior: "smooth"
              });
            }

            // Remove fade-out after transition
            items.forEach(item => item.classList.remove("fade-out"));

          }, 200); // Match the .3s fade duration
        }
      });
    }

    
  const galleryItems = document.querySelectorAll('.gallery-item');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const itemsPerPage = 6;
  let currentPage = 1;
  let currentFilter = 'all';

  function filterGallery() {
    let visibleItems = [];

    galleryItems.forEach(item => {
      const show = currentFilter === 'all' || item.dataset.category === currentFilter;

      item.style.display = show ? 'block' : 'none';

      const anchor = item.querySelector('a');
      if (anchor) {
        if (show) {
          visibleItems.push(item);
        // Add data-fancybox attribute so Fancybox sees this image
        anchor.setAttribute('data-fancybox', 'gallery');
      } else {
        // Remove data-fancybox so hidden images aren't included
          anchor.removeAttribute('data-fancybox');
        }
      }
    });

    // OPTIONAL: Rebind Fancybox (good for safety)
    Fancybox.bind("[data-fancybox]", {});

    paginateGallery(visibleItems);
  }


  function paginateGallery(items) {
    const totalPages = Math.ceil(items.length / itemsPerPage);
    const pagination = document.getElementById('pagination');
    if (!pagination) return;
    pagination.innerHTML = '';

    for (let i = 1; i <= totalPages; i++) {
      pagination.innerHTML += `
        <li class="page-item ${i === currentPage ? 'active' : ''}">
          <a class="page-link" href="#">${i}</a>
        </li>`;
    }

    items.forEach((item, index) => {
      item.style.display = (index >= (currentPage - 1) * itemsPerPage && index < currentPage * itemsPerPage) ? 'block' : 'none';
    });

    pagination.querySelectorAll('.page-link').forEach((link, index) => {
      link.addEventListener('click', e => {
        e.preventDefault();
        currentPage = index + 1;
        paginateGallery(items);
      });
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      currentPage = 1;
      filterGallery();
    });
  });

  filterGallery(); // Initial call

  

  // ! EMAILJS - SPINNER - BOOTSTRAP TOAST ================================================

    const form = document.getElementById("form-float");
    const fullNameInput = document.getElementById("FullName");
    const emailInput = document.getElementById("Email");
    const messageInput = document.getElementById("Message");
    
    function validateField(input, isValid) {
      if (isValid) {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
      } else {
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
      }
    }
    
    function validateFullName() {
      const value = fullNameInput.value.trim();
      validateField(fullNameInput, value.length > 0);
    }
    
    function validateEmail() {
      const value = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      validateField(emailInput, emailRegex.test(value));
    }
    
    function validateMessage() {
      const value = messageInput.value.trim();
      validateField(messageInput, value.length > 0);
    }
    
    // Validate on blur (click outside)
    fullNameInput.addEventListener("blur", validateFullName);
    emailInput.addEventListener("blur", validateEmail);
    messageInput.addEventListener("blur", validateMessage);
    
    // Final form validation on submit
    form.addEventListener("submit", e => {
      e.preventDefault();
    
      validateFullName();
      validateEmail();
      validateMessage();
    
      const isValid =
        fullNameInput.classList.contains("is-valid") &&
        emailInput.classList.contains("is-valid") &&
        messageInput.classList.contains("is-valid");
    
      if (isValid) {
        console.log("Form is valid!");
        form.classList.add("was-validated");
    
        // You can send with EmailJS or submit here
        // form.submit();
      } else {
        console.log("Form has errors!");
      }
    });

    
    const successToastEl = document.getElementById("successToast");
    const errorToastEl = document.getElementById("errorToast");
    
    const successToast = new bootstrap.Toast(successToastEl, { delay: 2500 });
    const errorToast = new bootstrap.Toast(errorToastEl, { delay: 2500 });
    
    const successProgress = successToastEl.querySelector(".toast-progress");
    const errorProgress = errorToastEl.querySelector(".toast-progress");
    
    // Reset and animate progress bar when toast shows
    successToastEl.addEventListener("show.bs.toast", () => {
      animateProgress(successProgress);
    });
    errorToastEl.addEventListener("show.bs.toast", () => {
      animateProgress(errorProgress);
    });
    
    function animateProgress(progress) {
      // Reset progress bar instantly
      progress.style.transition = "none";
      progress.style.transform = "scaleX(1)";
      void progress.offsetWidth; // trigger reflow
    
      // Animate shrinking
      progress.style.transition = "transform 2.5s linear";
      progress.style.transform = "scaleX(0)";
    }
    
    // Your validation functions here (validateFullName, validateEmail, validateMessage)...
    
    form.addEventListener("submit", (e) => {
      e.preventDefault();
    
      validateFullName();
      validateEmail();
      validateMessage();
    
      const isValid =
        fullNameInput.classList.contains("is-valid") &&
        emailInput.classList.contains("is-valid") &&
        messageInput.classList.contains("is-valid");
    
      if (isValid) {
        form.classList.add("was-validated");
        successToast.show();
      } else {
        errorToast.show();
      }
    });

    function resetProgress(progress) {
      // Remove transition so reset is instant
      progress.style.transition = 'none';
      progress.style.transform = 'scaleX(1)';
      
      // Trigger reflow to flush CSS changes
      void progress.offsetWidth;
    
      // Now set transition for animation
      progress.style.transition = 'transform 2.5s linear';
      progress.style.transform = 'scaleX(0)';
    }
    
    // Wrap toast show to reset progress first
    function showToastWithProgress(toastInstance, progressElement) {
      resetProgress(progressElement);
      toastInstance.show();
    }
    
    form.addEventListener("submit", (e) => {
      e.preventDefault();
    
      validateFullName();
      validateEmail();
      validateMessage();
    
      const isValid =
        fullNameInput.classList.contains("is-valid") &&
        emailInput.classList.contains("is-valid") &&
        messageInput.classList.contains("is-valid");
    
      if (isValid) {
        form.classList.add("was-validated");
        showToastWithProgress(successToast, successProgress);
      } else {
        showToastWithProgress(errorToast, errorProgress);
      }
    });
    
    // Optional: clean up progress when toast is hidden
    successToastEl.addEventListener('hidden.bs.toast', () => {
      successProgress.style.transition = 'none';
      successProgress.style.transform = 'scaleX(1)';
    });
    
    errorToastEl.addEventListener('hidden.bs.toast', () => {
      errorProgress.style.transition = 'none';
      errorProgress.style.transform = 'scaleX(1)';
    });
  });