document.addEventListener("DOMContentLoaded", function () {
    /* ===== HERO SLIDER ===== */
    const slides = document.querySelector(".slides");
    const slideItems = document.querySelectorAll(".slide");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");
    let heroIndex = 0;
    let heroAuto;
  
    if (slides && slideItems.length > 0) {
      function updateHero() {
        slides.style.transform = "translateX(-" + (heroIndex * 100) + "%)";
      }
  
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          heroIndex = (heroIndex + 1) % slideItems.length;
          updateHero();
          resetHeroAuto();
        });
      }
  
      if (prevBtn) {
        prevBtn.addEventListener("click", function () {
          heroIndex = (heroIndex - 1 + slideItems.length) % slideItems.length;
          updateHero();
          resetHeroAuto();
        });
      }
  
      function startHeroAuto() {
        heroAuto = setInterval(function () {
          heroIndex = (heroIndex + 1) % slideItems.length;
          updateHero();
        }, 3000);
      }
  
      function resetHeroAuto() {
        clearInterval(heroAuto);
        startHeroAuto();
      }
  
      startHeroAuto();
    }
  
    /* ===== FLEET FILTER ===== */
    window.filterFleet = function (cat, btn) {
      const cards = document.querySelectorAll(".fleet-card");
      const buttons = document.querySelectorAll(".fleet-filter .btn");
  
      cards.forEach(function (card) {
        card.style.display = (cat === "all" || card.dataset.cat === cat) ? "block" : "none";
      });
  
      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
  
      if (btn) btn.classList.add("active");
    };
  
    /* ===== MODAL ===== */
    window.openModal = function (title) {
      const modal = document.getElementById("fleetModal");
      const modalTitle = document.getElementById("modalTitle");
      if (modal && modalTitle) {
        modalTitle.innerText = title;
        modal.classList.add("active");
      }
    };
  
    window.closeModal = function () {
      const modal = document.getElementById("fleetModal");
      if (modal) modal.classList.remove("active");
    };
  
    /* ===== OPEN DETAILS (console) ===== */
    window.openDetails = function (name, type, desc, price, length, speed) {
      console.log(name, type, desc, price, length, speed);
    };
  
    /* ===== FAQ ===== */
    const faqBoxes = document.querySelectorAll("#faq .faq-box");
    faqBoxes.forEach(function (box) {
      box.addEventListener("click", function () {
        faqBoxes.forEach(function (item) {
          if (item !== box) item.classList.remove("active");
        });
        box.classList.toggle("active");
      });
    });
    if (faqBoxes.length > 0) faqBoxes[0].classList.add("active");
  
    const search = document.getElementById("faqSearch");
    if (search) {
      search.addEventListener("keyup", function () {
        const value = search.value.toLowerCase();
        faqBoxes.forEach(function (box) {
          box.style.display = box.innerText.toLowerCase().includes(value) ? "block" : "none";
        });
      });
    }
  
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    faqBoxes.forEach(function (box) {
      observer.observe(box);
    });
  
    /* ===== CUSTOMER REVIEWS ===== */
    const reviewForm = document.getElementById("customerReviewForm");
    const notification = document.getElementById("reviewNotification");
    const track = document.getElementById("reviewsTrack");
    const dotsContainer = document.getElementById("reviewDots");
    const slider = document.getElementById("reviewSlider");
  
    let index = 0;
    let interval;
    const cards = document.querySelectorAll("#reviews .review-card");
  
    cards.forEach(function (_, i) {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", function () {
        moveTo(i);
      });
      dotsContainer.appendChild(dot);
    });
  
    function moveTo(i) {
      index = i;
      const cardWidth = cards[0].offsetWidth + 20;
      track.style.transform = "translateX(-" + (index * cardWidth) + "px)";
      updateDots();
    }
  
    function updateDots() {
      const allDots = document.querySelectorAll("#reviews .dot");
      allDots.forEach(function (d) {
        d.classList.remove("active");
      });
      if (allDots[index]) allDots[index].classList.add("active");
    }
  
    function startAuto() {
      interval = setInterval(function () {
        index = (index + 1) % track.children.length;
        moveTo(index);
      }, 3500);
    }
  
    function stopAuto() {
      clearInterval(interval);
    }
  
    if (slider) {
      slider.addEventListener("mouseenter", stopAuto);
      slider.addEventListener("mouseleave", startAuto);
      slider.addEventListener("touchstart", stopAuto);
      slider.addEventListener("touchend", startAuto);
    }
  
    startAuto();
  
    if (reviewForm) {
      reviewForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("customerName").value;
        const role = document.getElementById("customerRole").value;
        const reviewText = document.getElementById("customerReview").value;
        const starRatingInput = document.querySelector('input[name="stars"]:checked');
        const starRating = starRatingInput ? starRatingInput.value : 5;
  
        const card = document.createElement("div");
        card.classList.add("review-card");
        card.innerHTML =
          "<p class='review-text'>" + reviewText + "</p>" +
          "<div class='client'>" +
          "<img src='assets/user.png'>" +
          "<div class='client-info'>" +
          "<h4>" + name + "</h4><span>" + role + "</span>" +
          "</div></div>" +
          "<div class='stars'>" + "★".repeat(starRating) + "</div>";
  
        track.appendChild(card);
  
        const dot = document.createElement("div");
        dot.classList.add("dot");
        dot.addEventListener("click", function () { moveTo(track.children.length - 1); });
        dotsContainer.appendChild(dot);
  
        const cardsAll = document.querySelectorAll("#reviews .review-card");
        index = cardsAll.length - 1;
        const cardWidth = cardsAll[0].offsetWidth + 20;
        track.style.transform = "translateX(-" + (index * cardWidth) + "px)";
        updateDots();
  
        notification.textContent = "Thanks for your input!";
        notification.style.opacity = 1;
        reviewForm.reset();
        setTimeout(function () { notification.style.opacity = 0; }, 3000);
      });
    }
  
    /* ===== BOOKING FORM ===== */
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
      bookingForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Thank you! Your yacht booking request has been sent.");
        bookingForm.reset();
      });
    }
  
    /* ===== SMOOTH SCROLL ===== */
    document.querySelectorAll("#sitemap-section a").forEach(function (link) {
      link.addEventListener("click", function (e) {
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  
  });