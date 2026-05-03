// 1. TRENDING SECTION SLIDER
const cardContainer = document.querySelector('.card-container');
const leftArrow = document.querySelector('.arrow-left');
const rightArrow = document.querySelector('.arrow-right');

function updateArrowVisibility() {
    if (!cardContainer) return;
    const scrollLeft = cardContainer.scrollLeft;
    const maxScroll = cardContainer.scrollWidth - cardContainer.clientWidth;
    leftArrow.style.display = scrollLeft > 5 ? 'flex' : 'none';
    rightArrow.style.display = scrollLeft < maxScroll - 5 ? 'flex' : 'none';
}

if (rightArrow) {
    rightArrow.addEventListener('click', () => {
        cardContainer.scrollBy({ left: 400, behavior: 'smooth' });
    });
}

if (leftArrow) {
    leftArrow.addEventListener('click', () => {
        cardContainer.scrollBy({ left: -400, behavior: 'smooth' });
    });
}

if (cardContainer) {
    cardContainer.addEventListener('scroll', updateArrowVisibility);
    updateArrowVisibility();
}


// 2. EMAIL VALIDATION & RESET
function setupEmailValidation(inputSelector, buttonSelector, messageSelector) {
    const input = document.querySelector(inputSelector);
    const button = document.querySelector(buttonSelector);
    const message = document.querySelector(messageSelector);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (input && button && message) {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const emailValue = input.value.trim();

            if (emailRegex.test(emailValue)) {
                // Success case
                message.innerText = 'Success! Your email has been registered.';
                message.style.color = '#2bb871'; // Green
                input.value = ''; // Reset input
                input.style.border = '1px solid #555'; // Reset border
            } else {
                // Error case
                message.innerText = 'Please enter a valid email address.';
                message.style.color = '#eb3942'; // Netflix Red
                input.style.border = '1px solid #eb3942'; // Red border
                input.focus();
            }

            // Optional: 3 seconds baad message khud hi gayab ho jaye
            setTimeout(() => {
                message.innerText = '';
            }, 3000);
        });
    }
}

// Dono sections par apply karein
setupEmailValidation('.email-input', '.btn-large', '.hero-msg');
setupEmailValidation('.big-email-input', '.big-btn', '.faq-msg');
