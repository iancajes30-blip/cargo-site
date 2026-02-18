
  // Define your dropdown data + placeholders
  const dropdownData = [
    {
      id: "cars",
      placeholder: "Select a car",
      options: ["Toyota", "Honda", "Ford", "BMW"]
    },
    {
      id: "pick-up",
      placeholder: "Select pick-up location",
      options: ["California", "Manhattan", "San Francisco", "Los Angeles"]
    },
    {
      id: "drop-off",
      placeholder: "Select drop-off location",
      options: ["California", "Manhattan", "San Francisco", "Los Angeles"]
    }
  ];

  // Reusable function to populate a dropdown
  function populateDropdown(dropdownId, placeholderText, items) {
    const dropdown = document.getElementById(dropdownId);

    // ✅ Create placeholder with unique ID
    const placeholder = document.createElement("option");
    placeholder.id = `${dropdownId}-placeholder`; // unique placeholder ID
    placeholder.text = placeholderText;
    placeholder.disabled = true;
    placeholder.selected = true;
    dropdown.add(placeholder);

    // Add options
    items.forEach(item => {
      const option = document.createElement("option");
      option.value = item.toLowerCase();
      option.text = item;
      dropdown.add(option);
    });
  }

  // Populate all dropdowns
  dropdownData.forEach(d => populateDropdown(d.id, d.placeholder, d.options));

  // Example: change one placeholder later
  document.getElementById("cars-placeholder").textContent = "Pick your favorite car...";


  // Car data with name + image
const cars = [
  {
    name: "Toyota Vios",
    image: "assets/Toyota Vios.png",
    year: "2023",
    model: "1.5 G CVT",
    transmission: "Automatic (CVT)",
    door: "4",
    fuel: "Gasoline",
    ac: "Yes",
    rent: "₱900"
  },
  {
    name: "Honda City",
    image: "assets/Honda City.png",
    year: "2023",
    model: "1.5 S MT",
    transmission: "Manual",
    door: "4",
    fuel: "Gasoline",
    ac: "Yes",
    rent: "₱1000"
  },
  {
    name: "Hyundai Accent",
    image: "assets/Hyundai Accent (1).png",
    year: "2020",
    model: "1.4 GL MT",
    transmission: "Manual",
    door: "4",
    fuel: "Gasoline",
    ac: "Yes",
    rent: "₱2000"
  },
  {
    name: "Toyota Corolla",
    image: "assets/Toyota Corolla.png",
    year: "2020",
    model: "1.8 E CVT",
    transmission: "CVT",
    door: "4",
    fuel: "Gasoline",
    ac: "Yes",
    rent: "₱2000"
  },
  {
    name: "Honda Civic",
    image: "assets/Honda Civic.png",
    year: "2020",
    model: "1.8 MST",
    transmission: "Manual",
    door: "4",
    fuel: "Gasoline",
    ac: "Yes",
    rent: "₱1000"
  },
  {
    name: "Nissan Almera",
    image: "assets/Nissan Almera.png",
    year: "2023",
    model: "1.5 E CVT",
    transmission: "CVT",
    door: "4",
    fuel: "Gasoline",
    ac: "Yes",
    rent: "₱2000"
  }
];

// Select HTML elements
// const carTitle = document.getElementById("car-title");
const carImage = document.getElementById("car-image");
const carList = document.getElementById("car-list");
const carYear = document.getElementById("car-year");
const carModel = document.getElementById("car-model");
const carTransmission = document.getElementById("car-transmission");
const carDoor = document.getElementById("car-door");
const carFuel = document.getElementById("car-fuel");
const carAc = document.getElementById("car-ac");
const carRent = document.getElementById("car-rent");

// ✅ Show first car by default
function showCar(car) {
  carImage.src = car.image;
  carModel.textContent = car.model;
  carYear.textContent = car.year;
  carTransmission.textContent = car.transmission;
  carDoor.textContent = car.door;
  carFuel.textContent = car.fuel;
  carAc.textContent = car.ac;
  carRent.textContent = car.rent;
}

// Keep track of the active list item
let activeItem = null;

// Populate the list dynamically
cars.forEach((car, index) => {
  const li = document.createElement("li");
  li.textContent = car.name;
  li.style.listStyleType = "none";
  li.style.padding = "8px";
  li.style.cursor = "pointer";
  li.style.borderRadius = "3px";

  // Default car (first one)
  if (index === 0) {
    li.style.backgroundColor = "#ff3c00";
    li.style.minWidth = "200px";
    li.style.color = "white";
    activeItem = li;
    showCar(car); // Show first car by default
  }

  // Handle click
  li.addEventListener("click", () => {
    // Reset previous active item
    if (activeItem) {
      activeItem.style.backgroundColor = "";
      activeItem.style.color = "";
    }

    // Highlight new active item
    li.style.backgroundColor = "#ff3c00";
    li.style.color = "white";
    activeItem = li;

    // Show the selected car details
    showCar(car);
  });

  carList.appendChild(li);
});
const reviews = [
  {
    username: "Arche C.",
    country: "Philippines",
    image: "assets/boy.png",
    review:
      "We rented a car from this website and had an amazing experience! The booking was easy and the rental rates were very affordable.",
    quote: "assets/left.png"
  },
    {
    username: "Ivan C.",
    country: "Philippines",
    image: "assets/boy.png",
    review:
      "We rented a car from this website and had an amazing experience! The booking was easy and the rental rates were very affordable.",
    quote: "assets/left.png"
  }
];

const reviewList = document.getElementById("review-list");

reviews.forEach((user) => {
  const reviewBox = document.createElement("div");
  reviewBox.classList.add("review-box");

  reviewBox.innerHTML = `
    <p>"${user.review}"</p>

    <div class="client-sect">
      <div class="client-profile">
        <img src="${user.image}" alt="${user.username}"  id="user-profile">
        <div>
          <h2  id="user-name">${user.username}</h2>
          <p id="user-country">${user.country}</p>
        </div>
      </div>

      <div class="quote">
        <img src="${user.quote}" alt="quote" id="qoute">
      </div>
    </div>
  `;

  reviewList.appendChild(reviewBox);
});


const faqs = [
  {
    question: "What is special about comparing rental car deals?",
    answer:
      "Comparing rental car deals helps you find the best option that fits your budget and requirements, ensuring you get the most value for your money."
  },
  {
    question: "How do I find the car rental deals?",
    answer:
      "You can find rental car deals by researching online, comparing prices from different rental companies, and checking for discounts or promotions."
  },
  {
    question: "How do I find such low rental car prices?",
    answer:
      "Low rental prices can be found by booking early, being flexible with dates, and using price comparison platforms."
  }
];

const faqList = document.getElementById("faq-list");

faqs.forEach((faq, index) => {
  const item = document.createElement("div");
  item.classList.add("faq-item");

  item.innerHTML = `
    <button class="faq-question">
      <span>${index + 1}. ${faq.question}</span>
      <span class="icon">⌄</span>
    </button>

    <div class="faq-answer">
      <p>${faq.answer}</p>
    </div>
  `;

  faqList.appendChild(item);
});


document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    const isOpen = answer.classList.contains("open");

    document.querySelectorAll(".faq-answer").forEach(a => {
      a.classList.remove("open");
      a.previousElementSibling.classList.remove("active");
    });

    if (!isOpen) {
      answer.classList.add("open");
      button.classList.add("active");
    }
  });
});

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("mobile-nav");
const links = nav.querySelectorAll("a");

/* Toggle menu */
menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  nav.classList.toggle("active");
});

/* Close menu when clicking a link */
links.forEach(link => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    nav.classList.remove("active");
  });
});


