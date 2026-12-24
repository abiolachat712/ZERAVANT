
document.querySelectorAll('.arrival-card').forEach(card => {
    const imageArea = card.querySelector('.arrival-image');

    imageArea.addEventListener('click', function (event) {
        if (window.matchMedia('(hover: none)').matches) {
            event.preventDefault();
            event.stopPropagation();
            card.classList.toggle('show-model');
        }
    });
});

const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.querySelector('.main-navigation');

function setNavigationOpen(isOpen) {
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    mainNavigation.classList.toggle('is-open', isOpen);
}

menuToggle.addEventListener('click', function () {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setNavigationOpen(!isOpen);
});

mainNavigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function () {
        setNavigationOpen(false);
    });
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setNavigationOpen(false);
        menuToggle.focus();
    }
});

if (window.lucide) {
    window.lucide.createIcons();
}

const zeravantWhatsAppNumber = '2347086591026';
const whatsappIconMarkup = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3C8.87 3 3.03 8.82 3.03 15.98c0 2.28.6 4.5 1.74 6.46L3 29l6.75-1.77a13.04 13.04 0 0 0 6.28 1.6h.01c7.16 0 13-5.83 13-12.99A12.91 12.91 0 0 0 25.22 6.6 12.91 12.91 0 0 0 16.04 3Zm0 23.62h-.01c-1.96 0-3.89-.53-5.57-1.54l-.4-.24-4.01 1.05 1.07-3.91-.26-.41a10.78 10.78 0 0 1-1.65-5.59c0-5.97 4.86-10.82 10.84-10.82 2.9 0 5.62 1.13 7.67 3.18a10.76 10.76 0 0 1 3.17 7.67c0 5.98-4.86 10.84-10.85 10.84Zm5.95-8.12c-.33-.16-1.95-.96-2.25-1.07-.3-.11-.52-.16-.74.16-.22.33-.85 1.07-1.04 1.29-.19.22-.38.25-.71.08-.33-.16-1.39-.51-2.64-1.63-.98-.87-1.64-1.95-1.83-2.28-.19-.33-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.22-.32.33-.54.11-.22.06-.41-.03-.57-.08-.16-.74-1.78-1.01-2.43-.26-.64-.53-.55-.73-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.37c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.87.69.79.25 1.51.22 2.08.13.63-.09 1.95-.8 2.22-1.57.28-.77.28-1.43.2-1.57-.08-.14-.3-.22-.63-.38Z"/></svg>';

function createWhatsAppUrl(message) {
    const baseUrl = `https://wa.me/${zeravantWhatsAppNumber}`;
    return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
}

function initializeWhatsAppLinks() {
    const floatingLink = document.createElement('a');
    floatingLink.className = 'whatsapp-float';
    floatingLink.href = createWhatsAppUrl();
    floatingLink.target = '_blank';
    floatingLink.rel = 'noopener noreferrer';
    floatingLink.setAttribute('aria-label', 'Chat with ZERAVANT on WhatsApp');
    floatingLink.title = 'Chat with ZERAVANT on WhatsApp';
    floatingLink.innerHTML = whatsappIconMarkup;
    document.body.appendChild(floatingLink);
}

initializeWhatsAppLinks();

(() => {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    const status = document.querySelector('.newsletter-status');
    const emailInput = form.querySelector('input[type="email"]');
    const submitButton = form.querySelector('button[type="submit"]');
    const idleButtonText = submitButton.textContent;
    let isSubmitting = false;

    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (isSubmitting) return;

        const email = emailInput.value.trim();
        emailInput.value = email;
        if (!email || !emailInput.checkValidity()) {
            status.textContent = 'Please enter a valid email address.';
            emailInput.reportValidity();
            return;
        }

        const endpoint = form.getAttribute('action');
        if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
            status.textContent = 'Newsletter signup is not configured yet. Please try again later.';
            return;
        }

        isSubmitting = true;
        submitButton.disabled = true;
        submitButton.textContent = 'SENDING...';
        form.setAttribute('aria-busy', 'true');
        status.textContent = '';

        try {
            const formData = new FormData(form);
            formData.set('email', email);
            const response = await fetch(endpoint, {
                method: 'POST',
                body: formData,
                headers: { Accept: 'application/json' }
            });
            const result = await response.json();

            if (!response.ok || (result.errors && result.errors.length)) {
                throw new Error('Formspree rejected the newsletter submission.');
            }

            status.textContent = 'Thank you for subscribing to ZERAVANT updates!';
            form.reset();
        } catch (error) {
            console.error('Unable to submit the ZERAVANT newsletter signup.', error);
            status.textContent = "We couldn't process your subscription. Please try again.";
        } finally {
            isSubmitting = false;
            submitButton.disabled = false;
            submitButton.textContent = idleButtonText;
            form.removeAttribute('aria-busy');
        }
    });
})();

(() => {
    const form = document.querySelector('#contact-form');
    if (!form) return;

    const fields = Array.from(form.querySelectorAll('input, textarea'));
    const status = form.querySelector('#contact-form-status');
    const whatsappFallback = form.querySelector('.contact-whatsapp-fallback');

    function validateField(field) {
        const error = document.getElementById(`${field.id}-error`);
        let message = '';

        if (!field.value.trim()) {
            message = 'This field is required.';
        } else if (field.type === 'email' && !field.validity.valid) {
            message = 'Enter a valid email address.';
        }

        field.setAttribute('aria-invalid', String(Boolean(message)));
        error.textContent = message;
        error.hidden = !message;
        return !message;
    }

    fields.forEach(field => {
        field.addEventListener('input', () => {
            if (field.getAttribute('aria-invalid') === 'true') validateField(field);
            status.textContent = '';
            whatsappFallback.hidden = true;
        });
    });

    form.addEventListener('submit', event => {
        event.preventDefault();
        status.textContent = '';

        const invalidFields = fields.filter(field => !validateField(field));
        if (invalidFields.length) {
            status.textContent = 'Please correct the highlighted fields before continuing.';
            invalidFields[0].focus();
            return;
        }

        const customer = Object.fromEntries(fields.map(field => [field.name, field.value.trim()]));
        const message = [
            'Hello ZERAVANT! I would like to make an enquiry.',
            '',
            `Full name: ${customer.name}`,
            `Email address: ${customer.email}`,
            `Subject: ${customer.subject}`,
            '',
            'Message:',
            customer.message
        ].join('\n');
        const whatsappUrl = createWhatsAppUrl(message);

        try {
            const whatsappWindow = window.open(whatsappUrl, '_blank');
            if (whatsappWindow) {
                whatsappWindow.opener = null;
                whatsappFallback.hidden = true;
                status.textContent = 'WhatsApp opened with your prepared message. Review it and press Send to complete your enquiry.';
            } else {
                whatsappFallback.href = whatsappUrl;
                whatsappFallback.hidden = false;
                status.textContent = 'WhatsApp could not be opened automatically. Use the link below to open your prepared message.';
            }
        } catch (error) {
            console.error('Unable to open the Contact form message in WhatsApp.', error);
            whatsappFallback.href = whatsappUrl;
            whatsappFallback.hidden = false;
            status.textContent = 'WhatsApp could not be opened automatically. Use the link below to open your prepared message.';
        }
    });
})();

(() => {
    const accordion = document.querySelector('.contact-faq-list');
    if (!accordion) return;

    const questions = Array.from(accordion.querySelectorAll('.contact-faq-question'));

    questions.forEach(question => {
        question.addEventListener('click', () => {
            const shouldExpand = question.getAttribute('aria-expanded') !== 'true';

            questions.forEach(item => {
                item.setAttribute('aria-expanded', 'false');
                const answer = document.getElementById(item.getAttribute('aria-controls'));
                answer.classList.remove('is-open');
                answer.setAttribute('aria-hidden', 'true');
            });

            if (shouldExpand) {
                question.setAttribute('aria-expanded', 'true');
                const answer = document.getElementById(question.getAttribute('aria-controls'));
                answer.classList.add('is-open');
                answer.setAttribute('aria-hidden', 'false');
            }
        });
    });
})();

function readCartForHeader() {
    try {
        const cart = JSON.parse(localStorage.getItem('zeravantCart') || '{}');
        if (!cart || Array.isArray(cart) || typeof cart !== 'object') {
            console.error('Saved cart data is not a valid object.');
            return {};
        }
        return Object.fromEntries(Object.entries(cart).filter(([, quantity]) =>
            Number.isInteger(quantity) && quantity > 0
        ));
    } catch (error) {
        console.error('Unable to read the saved cart for the header.', error);
        return {};
    }
}

function updateCartHeaderCount(cart) {
    const total = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
    document.querySelectorAll('.bag-button').forEach(button => {
        const badge = button.querySelector('.bag-count');
        const label = button.querySelector('.bag-label');
        if (badge) {
            badge.textContent = String(total);
            badge.hidden = total === 0;
        }
        if (label) label.textContent = `Bag (${total})`;
        button.setAttribute('aria-label', `Shopping bag, ${total} ${total === 1 ? 'item' : 'items'}`);
    });
}

function refreshCartHeaderCount() {
    updateCartHeaderCount(readCartForHeader());
}

refreshCartHeaderCount();
window.addEventListener('storage', refreshCartHeaderCount);

document.querySelectorAll('.add-to-bag-btn[data-add-to-cart]').forEach(button => {
    button.addEventListener('click', () => {
        const productId = button.dataset.addToCart;
        const product = zeravantProducts.find(item => item.id === productId);
        if (!product) {
            console.error(`Unable to add unknown homepage product ${productId} to the shopping bag.`);
            return;
        }
        const cart = readZeravantCart();
        cart[productId] = (cart[productId] || 0) + 1;
        if (saveZeravantCart(cart)) updateCartHeaderCount(cart);
    });
});

const zeravantProducts = [
        {
            id: 'statement-shoulder-black',
            pageId: 'blackcoach',
            style: 'shoulder',
            styleName: 'Statement Shoulder',
            colour: 'Black',
            image: 'assets/images/blackcoach.webp',
            modelImage: 'assets/images/model3.webp',
            price: 100000,
            description: 'Understated elegance, finished with considered golden detail.'
        },
        {
            id: 'statement-shoulder-white',
            pageId: 'whitecoach',
            style: 'shoulder',
            styleName: 'Statement Shoulder',
            colour: 'White',
            image: 'assets/images/whitecoach.webp',
            modelImage: 'assets/images/model4.webp',
            price: 100000,
            description: 'A crisp, graceful silhouette made for light-filled days.'
        },
        {
            id: 'statement-shoulder-brown',
            pageId: 'browncoach',
            style: 'shoulder',
            styleName: 'Statement Shoulder',
            colour: 'Brown',
            image: 'assets/images/browncoach.webp',
            modelImage: 'assets/images/model1.webp',
            price: 100000,
            description: 'A warm classic with a distinctive, polished finish.'
        },
        {
            id: 'statement-shoulder-light-purple',
            pageId: 'purplecoach',
            style: 'shoulder',
            styleName: 'Statement Shoulder',
            colour: 'Lavender',
            image: 'assets/images/purplecoach.webp',
            modelImage: 'assets/images/model5.webp',
            price: 100000,
            description: 'A soft lilac accent brings a fresh note to a timeless form.'
        },
        {
            id: 'statement-shoulder-pink',
            pageId: 'pinkcoach',
            style: 'shoulder',
            styleName: 'Statement Shoulder',
            colour: 'Pink',
            image: 'assets/images/pinkcoach.webp',
            modelImage: 'assets/images/model6.webp',
            price: 100000,
            description: 'A refined blush tone with an unmistakably feminine edge.'
        },
        {
            id: 'statement-shoulder-wine',
            pageId: 'winecoach',
            style: 'shoulder',
            styleName: 'Statement Shoulder',
            colour: 'Wine',
            image: 'assets/images/winecoach.webp',
            modelImage: 'assets/images/model2.webp',
            price: 100000,
            description: 'Deep wine colour lends quiet drama to this signature shape.'
        },
        {
            id: 'signature-top-handle-wine',
            pageId: 'winebirkin',
            style: 'top-handle',
            styleName: 'Signature Top-Handle',
            colour: 'Wine',
            image: 'assets/images/winebirkin.webp',
            modelImage: 'assets/images/model10.webp',
            price: 150000,
            description: 'A structured icon in a rich, expressive wine hue.'
        },
        {
            id: 'signature-top-handle-brown',
            pageId: 'brownbirkin',
            style: 'top-handle',
            styleName: 'Signature Top-Handle',
            colour: 'Brown',
            image: 'assets/images/brownbirkin.webp',
            modelImage: 'assets/images/model7.webp',
            price: 150000,
            description: 'Sculpted lines and warm brown tones define this enduring silhouette.'
        },
        {
            id: 'signature-top-handle-white',
            pageId: 'whitebirkin',
            style: 'top-handle',
            styleName: 'Signature Top-Handle',
            colour: 'White',
            image: 'assets/images/whitebirkin.webp',
            modelImage: 'assets/images/model9.webp',
            price: 150000,
            description: 'A luminous statement with a graceful, structured profile.'
        },
        {
            id: 'signature-top-handle-deep-purple',
            pageId: 'purplebirkin',
            style: 'top-handle',
            styleName: 'Signature Top-Handle',
            colour: 'Deep Purple',
            image: 'assets/images/purplebirkin.webp',
            modelImage: 'assets/images/model11.webp',
            price: 150000,
            description: 'A saturated jewel tone meets the collection’s signature shape.'
        },
        {
            id: 'signature-top-handle-pink',
            pageId: 'pinkbirkin',
            style: 'top-handle',
            styleName: 'Signature Top-Handle',
            colour: 'Pink',
            image: 'assets/images/pinkbirkin.webp',
            modelImage: 'assets/images/model8.webp',
            price: 150000,
            description: 'A soft, poised colourway with distinctive gold accents.'
        },
        {
            id: 'signature-top-handle-black',
            pageId: 'blackbirkin',
            style: 'top-handle',
            styleName: 'Signature Top-Handle',
            colour: 'Black',
            image: 'assets/images/blackbirkin.webp',
            modelImage: 'assets/images/model12.webp',
            price: 150000,
            description: 'A classic black finish lends lasting presence to a modern heirloom.'
        }
];

const zeravantProductByPageId = new Map(zeravantProducts.map(product => [product.pageId, product]));
const zeravantCartKey = 'zeravantCart';
const zeravantWishlistKey = 'zeravantWishlist';
const validZeravantProductIds = new Set(zeravantProducts.map(product => product.id));
const zeravantCurrency = new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
});

function readZeravantCart() {
    try {
        const value = JSON.parse(localStorage.getItem(zeravantCartKey) || '{}');
        if (!value || Array.isArray(value) || typeof value !== 'object') {
            console.error('Saved shopping bag data is not a valid object.');
            return {};
        }
        return Object.fromEntries(Object.entries(value).filter(([id, quantity]) =>
            validZeravantProductIds.has(id) && Number.isInteger(quantity) && quantity > 0
        ));
    } catch (error) {
        console.error('Unable to read the saved shopping bag.', error);
        return {};
    }
}

function saveZeravantCart(cart) {
    try {
        localStorage.setItem(zeravantCartKey, JSON.stringify(cart));
        return true;
    } catch (error) {
        console.error('Unable to save the shopping bag.', error);
        return false;
    }
}

function formatZeravantPrice(amount) {
    return zeravantCurrency.format(amount);
}

function zeravantProductUrl(product) {
    return `product.html?id=${encodeURIComponent(product.pageId)}`;
}

function getZeravantCartItems(cart) {
    return Object.entries(cart).map(([id, quantity]) => {
        const product = zeravantProducts.find(item => item.id === id);
        return product ? { ...product, quantity, subtotal: product.price * quantity } : null;
    }).filter(Boolean);
}

function getZeravantCartSubtotal(items) {
    return items.reduce((total, item) => total + item.subtotal, 0);
}

(() => {
    const searchButtons = Array.from(document.querySelectorAll('.search-button'));
    if (searchButtons.length === 0) return;

    const overlay = document.createElement('div');
    overlay.className = 'search-overlay';
    overlay.id = 'zeravant-search-overlay';
    overlay.hidden = true;
    overlay.innerHTML = `
        <section class="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-dialog-title">
            <header class="search-dialog-header">
                <div>
                    <p class="search-dialog-eyebrow">THE ZERAVANT COLLECTION</p>
                    <h2 id="search-dialog-title">Find Your Signature.</h2>
                </div>
                <button class="search-close-button" type="button" aria-label="Close search">
                    <span aria-hidden="true">×</span>
                </button>
            </header>
            <label class="visually-hidden" for="zeravant-search-input">Search handbags, styles or colours</label>
            <input class="search-input" id="zeravant-search-input" type="search"
                placeholder="Search handbags, styles or colours..." autocomplete="off">
            <p class="search-result-count" role="status" aria-live="polite"></p>
            <div class="search-results" role="region" aria-label="Search results" aria-live="polite"></div>
        </section>
    `;
    document.body.appendChild(overlay);

    const dialog = overlay.querySelector('.search-dialog');
    const input = overlay.querySelector('.search-input');
    const resultCount = overlay.querySelector('.search-result-count');
    const results = overlay.querySelector('.search-results');
    const closeButton = overlay.querySelector('.search-close-button');
    let returnFocusTarget = null;

    function normalizeSearchText(value) {
        return value.toLocaleLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    }

    function renderSearchResults() {
        const query = normalizeSearchText(input.value);
        results.replaceChildren();

        if (!query) {
            resultCount.textContent = '';
            const prompt = document.createElement('p');
            prompt.className = 'search-empty-prompt';
            prompt.textContent = 'Search handbags by name, style or colour.';
            results.appendChild(prompt);
            return;
        }

        const matches = zeravantProducts.filter(product =>
            normalizeSearchText(`${product.colour} ${product.styleName} Bag`).includes(query)
        );

        resultCount.textContent = `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`;
        if (matches.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'search-empty-state';
            emptyState.innerHTML = '<p>No products found.</p><p>Try another handbag name, style or colour.</p>';
            results.appendChild(emptyState);
            return;
        }

        matches.forEach(product => {
            const productName = `${product.colour} ${product.styleName} Bag`;
            const result = document.createElement('a');
            result.className = 'search-result-card';
            result.href = zeravantProductUrl(product);
            result.setAttribute('aria-label', `${productName}, ${formatZeravantPrice(product.price)}`);

            const image = document.createElement('img');
            image.src = product.image;
            image.alt = `${product.colour} ${product.styleName} handbag`;
            image.loading = 'lazy';

            const details = document.createElement('span');
            details.className = 'search-result-details';

            const name = document.createElement('span');
            name.className = 'search-result-name';
            name.textContent = productName;

            const colour = document.createElement('span');
            colour.className = 'search-result-colour';
            colour.textContent = `Colour: ${product.colour}`;

            const price = document.createElement('span');
            price.className = 'search-result-price';
            price.textContent = formatZeravantPrice(product.price);

            details.append(name, colour, price);
            result.append(image, details);
            results.appendChild(result);
        });
    }

    function openSearch(button) {
        if (menuToggle.getAttribute('aria-expanded') === 'true') {
            setNavigationOpen(false);
        }
        returnFocusTarget = button;
        searchButtons.forEach(searchButton => searchButton.setAttribute('aria-expanded', 'true'));
        overlay.hidden = false;
        document.body.classList.add('search-is-open');
        renderSearchResults();
        input.focus();
    }

    function closeSearch() {
        if (overlay.hidden) return;
        overlay.hidden = true;
        document.body.classList.remove('search-is-open');
        searchButtons.forEach(searchButton => searchButton.setAttribute('aria-expanded', 'false'));
        if (returnFocusTarget) returnFocusTarget.focus();
    }

    searchButtons.forEach(button => {
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-controls', overlay.id);
        button.setAttribute('aria-haspopup', 'dialog');
        button.addEventListener('click', () => openSearch(button));
    });

    input.addEventListener('input', renderSearchResults);
    closeButton.addEventListener('click', closeSearch);
    overlay.addEventListener('click', event => {
        if (event.target === overlay) closeSearch();
    });

    document.addEventListener('keydown', event => {
        if (overlay.hidden) return;

        if (event.key === 'Escape') {
            event.preventDefault();
            closeSearch();
            return;
        }
        if (event.key !== 'Tab') return;

        const focusableElements = Array.from(dialog.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), a[href]'
        ));
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    });
})();

function readWishlistIds() {
    try {
        const value = JSON.parse(localStorage.getItem(zeravantWishlistKey) || '[]');
        if (!Array.isArray(value)) {
            console.error('Saved wishlist data is not an array.');
            return [];
        }

        const ids = Array.from(new Set(value.filter(id =>
            typeof id === 'string' && validZeravantProductIds.has(id)
        )));
        if (ids.length !== value.length) {
            try {
                localStorage.setItem(zeravantWishlistKey, JSON.stringify(ids));
            } catch (error) {
                console.error('Unable to clean outdated saved wishlist items.', error);
            }
        }
        return ids;
    } catch (error) {
        console.error('Unable to read the saved wishlist.', error);
        return [];
    }
}

function saveWishlistIds(ids) {
    const validIds = Array.from(new Set(ids.filter(id =>
        typeof id === 'string' && validZeravantProductIds.has(id)
    )));
    try {
        localStorage.setItem(zeravantWishlistKey, JSON.stringify(validIds));
        return true;
    } catch (error) {
        console.error('Unable to save the wishlist.', error);
        return false;
    }
}

function updateWishlistHeaderLabels(count = readWishlistIds().length) {
    document.querySelectorAll('.wishlist-button').forEach(link => {
        link.setAttribute('aria-label', `Wishlist, ${count} saved ${count === 1 ? 'item' : 'items'}`);
    });
}

updateWishlistHeaderLabels();

window.addEventListener('storage', event => {
    if (event.key === zeravantWishlistKey) updateWishlistHeaderLabels();
});

(() => {
    const buttons = Array.from(document.querySelectorAll('.wishlist-btn[data-wishlist]'));
    if (!buttons.length) return;

    function renderButtons() {
        const savedIds = new Set(readWishlistIds());
        buttons.forEach(button => {
            const product = zeravantProducts.find(item => item.id === button.dataset.wishlist);
            if (!product) {
                console.error(`Unknown homepage wishlist product: ${button.dataset.wishlist}`);
                return;
            }

            const isSaved = savedIds.has(product.id);
            button.classList.toggle('is-saved', isSaved);
            button.setAttribute('aria-pressed', String(isSaved));
            button.setAttribute(
                'aria-label',
                `${isSaved ? 'Remove' : 'Add'} ${product.colour} ${product.styleName} ${isSaved ? 'from' : 'to'} wishlist`
            );
            button.textContent = isSaved ? '♥' : '♡';
        });
        updateWishlistHeaderLabels(savedIds.size);
    }

    buttons.forEach(button => {
        button.addEventListener('click', event => {
            event.preventDefault();
            event.stopPropagation();

            const product = zeravantProducts.find(item => item.id === button.dataset.wishlist);
            if (!product) {
                console.error(`Unknown homepage wishlist product: ${button.dataset.wishlist}`);
                return;
            }

            const savedIds = new Set(readWishlistIds());
            if (savedIds.has(product.id)) {
                savedIds.delete(product.id);
            } else {
                savedIds.add(product.id);
            }

            if (saveWishlistIds(Array.from(savedIds))) renderButtons();
        });
    });

    window.addEventListener('storage', event => {
        if (event.key === zeravantWishlistKey) renderButtons();
    });
    window.addEventListener('pageshow', renderButtons);
    renderButtons();
})();

(() => {
    const catalogue = document.querySelector('.shop-product-grid');
    if (!catalogue) return;

    const products = zeravantProducts;

    const collectionIds = new URLSearchParams(window.location.search).get('collection') === 'new-arrivals'
        ? [
            'statement-shoulder-brown',
            'statement-shoulder-wine',
            'statement-shoulder-black',
            'statement-shoulder-pink',
            'statement-shoulder-light-purple',
            'statement-shoulder-white'
        ]
        : null;
    const collectionProducts = collectionIds
        ? collectionIds.map(id => products.find(product => product.id === id)).filter(Boolean)
        : products;
    const collectionHeading = document.querySelector('#shop-hero-title');
    const collectionReset = document.querySelector('.shop-collection-reset');
    if (collectionIds) {
        collectionHeading.textContent = 'New Arrivals';
        collectionReset.hidden = false;
    }

    const currency = new Intl.NumberFormat('en-NG', {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 0
    });
    const wishlistKey = zeravantWishlistKey;
    const cartKey = zeravantCartKey;
    const wishlist = new Set(readWishlistIds());
    const cart = readStoredCart();
    const countLabel = document.querySelector('.shop-result-count');
    const emptyState = document.querySelector('.shop-empty-state');
    const sortControl = document.querySelector('.shop-sort');
    const filterPanel = document.querySelector('.shop-filters');
    const filterToggle = document.querySelector('.shop-filter-toggle');
    const filterBackdrop = document.querySelector('.shop-filter-backdrop');
    const wishlistPanel = document.querySelector('.shop-wishlist-panel');
    const wishlistBackdrop = document.querySelector('.shop-wishlist-backdrop');
    const wishlistItems = document.querySelector('.shop-wishlist-items');
    const cartPanel = document.querySelector('.shop-cart-panel');
    const cartBackdrop = document.querySelector('.shop-cart-backdrop');
    const cartItems = document.querySelector('.shop-cart-items');
    const toast = document.querySelector('.shop-toast');
    const availabilityInput = document.querySelector('input[name="availability"]');
    const availabilityNote = document.querySelector('.shop-availability-note');
    const hasStockInfo = products.some(product => typeof product.inStock === 'boolean');
    const requestedStyle = new URLSearchParams(window.location.search).get('style');
    const initialStyle = ['shoulder', 'top-handle'].includes(requestedStyle) ? requestedStyle : 'all';
    const initialStyleInput = document.querySelector(`input[name="bag-style"][value="${initialStyle}"]`);
    if (initialStyleInput) initialStyleInput.checked = true;
    let activeFilters = { style: initialStyle, colours: [], prices: [], inStock: false };
    let toastTimer;

    function readStoredCart() {
        return readZeravantCart();
    }

    function saveStoredValue(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Unable to save ${key} to localStorage.`, error);
            showToast('Your selection could not be saved in this browser.');
            return false;
        }
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('is-visible');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
    }

    function productCard(product) {
        const saved = wishlist.has(product.id);
        const price = currency.format(product.price);
        return `
            <article class="shop-product-card" data-product-id="${product.id}">
                <div class="shop-product-image">
                    <img src="${product.image}" alt="${product.colour} ${product.styleName} handbag" loading="lazy">
                    <button class="shop-card-wishlist${saved ? ' is-saved' : ''}" type="button"
                        data-wishlist="${product.id}" aria-pressed="${saved}"
                        aria-label="${saved ? 'Remove' : 'Add'} ${product.colour} ${product.styleName} ${saved ? 'from' : 'to'} wishlist">
                        <svg viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor"
                            stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"></path>
                        </svg>
                    </button>
                </div>
                <div class="shop-product-details">
                    <p class="shop-product-style">${product.styleName}</p>
                    <h3>${product.styleName} — ${product.colour}</h3>
                    <p class="shop-product-colour">Colour: ${product.colour}</p>
                    <p class="shop-product-description">${product.description}</p>
                    <div class="shop-product-buy">
                        <span class="shop-product-price">${price}</span>
                        <button class="shop-card-add" type="button" data-add-to-cart="${product.id}"
                            aria-label="Add ${product.colour} ${product.styleName} to shopping bag">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
                                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M5 8h14l1 13H4L5 8Z"></path><path d="M9 8V6a3 3 0 0 1 6 0v2"></path>
                            </svg>
                        </button>
                    </div>
                    <a class="shop-view-product" href="${zeravantProductUrl(product)}">VIEW PRODUCT <span aria-hidden="true">↗</span></a>
                </div>
            </article>
        `;
    }

    function matchesPrice(product, selectedRanges) {
        if (!selectedRanges.length) return true;
        return selectedRanges.some(range => {
            if (range === 'under-100') return product.price < 100000;
            if (range === '100-149999') return product.price >= 100000 && product.price <= 149999;
            if (range === '150-200') return product.price >= 150000 && product.price <= 200000;
            return false;
        });
    }

    function visibleProducts() {
        const filtered = collectionProducts.filter(product =>
            (activeFilters.style === 'all' || product.style === activeFilters.style) &&
            (!activeFilters.colours.length || activeFilters.colours.includes(product.colour)) &&
            matchesPrice(product, activeFilters.prices) &&
            (!activeFilters.inStock || product.inStock === true)
        );

        if (sortControl.value === 'newest') return filtered.slice().reverse();
        if (sortControl.value === 'price-low' || sortControl.value === 'price-high') {
            const direction = sortControl.value === 'price-low' ? 1 : -1;
            return filtered.slice().sort((first, second) => (first.price - second.price) * direction);
        }
        return filtered;
    }

    function renderProducts() {
        const visible = visibleProducts();
        catalogue.innerHTML = visible.map(productCard).join('');
        countLabel.textContent = `Showing ${visible.length} of ${collectionProducts.length} products`;
        emptyState.hidden = visible.length > 0;
    }

    function cartQuantity() {
        return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
    }

    function renderCart() {
        const total = cartQuantity();
        updateCartHeaderCount(cart);
        document.querySelector('.shop-cart-count').textContent = `(${total})`;

        const entries = Object.entries(cart).filter(([id, quantity]) =>
            quantity > 0 && products.some(product => product.id === id)
        );
        if (!entries.length) {
            cartItems.innerHTML = '<p class="shop-cart-empty">Your shopping bag is currently empty.</p>';
            return;
        }
        cartItems.innerHTML = entries.map(([id, quantity]) => {
            const product = products.find(item => item.id === id);
            const price = currency.format(product.price);
            return `
                <article class="shop-cart-item">
                    <img src="${product.image}" alt="" loading="lazy">
                    <div>
                        <h3>${product.styleName} — ${product.colour}</h3>
                        <p>${price} · Qty ${quantity}</p>
                    </div>
                    <button class="shop-cart-remove" type="button" data-remove-cart="${product.id}">Remove</button>
                </article>
            `;
        }).join('');
    }

    function renderWishlist() {
        updateWishlistHeaderLabels(wishlist.size);
        document.querySelector('.shop-wishlist-count').textContent = `(${wishlist.size})`;
        const savedProducts = products.filter(product => wishlist.has(product.id));
        if (!savedProducts.length) {
            wishlistItems.innerHTML = '<p class="shop-cart-empty">Your wishlist is currently empty.</p>';
            return;
        }
        wishlistItems.innerHTML = savedProducts.map(product => {
            const price = currency.format(product.price);
            return `
                <article class="shop-cart-item">
                    <img src="${product.image}" alt="" loading="lazy">
                    <div>
                        <h3>${product.styleName} — ${product.colour}</h3>
                        <p>${price}</p>
                    </div>
                    <button class="shop-cart-remove" type="button" data-remove-wishlist="${product.id}">Remove</button>
                </article>
            `;
        }).join('');
    }

    function setWishlistOpen(isOpen) {
        wishlistPanel.hidden = !isOpen;
        wishlistPanel.setAttribute('aria-hidden', String(!isOpen));
        wishlistBackdrop.hidden = !isOpen;
        document.querySelectorAll('.wishlist-button, .main-navigation a[href="#wishlist"]').forEach(link => {
            link.setAttribute('aria-expanded', String(isOpen));
        });
        if (isOpen) document.querySelector('.shop-wishlist-close').focus();
    }

    function setCartOpen(isOpen) {
        cartPanel.hidden = !isOpen;
        cartPanel.setAttribute('aria-hidden', String(!isOpen));
        cartBackdrop.hidden = !isOpen;
        if (isOpen) document.querySelector('.shop-cart-close').focus();
    }

    function setFiltersOpen(isOpen) {
        filterPanel.classList.toggle('is-open', isOpen);
        filterBackdrop.hidden = !isOpen;
        filterToggle.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) document.querySelector('.shop-filter-close').focus();
    }

    const closeFiltersOnDesktop = () => {
        if (window.innerWidth > 850 && filterPanel.classList.contains('is-open')) {
            setFiltersOpen(false);
        }
    };
    window.addEventListener('resize', closeFiltersOnDesktop);

    catalogue.addEventListener('click', event => {
        const wishlistButton = event.target.closest('[data-wishlist]');
        if (wishlistButton) {
            const id = wishlistButton.dataset.wishlist;
            const product = products.find(item => item.id === id);
            if (!product) return;
            const updatedWishlist = new Set(wishlist);
            const isRemoving = updatedWishlist.has(id);
            if (isRemoving) updatedWishlist.delete(id);
            else updatedWishlist.add(id);
            if (!saveWishlistIds(Array.from(updatedWishlist))) {
                showToast('Your wishlist could not be updated in this browser.');
                return;
            }
            wishlist.clear();
            updatedWishlist.forEach(savedId => wishlist.add(savedId));
            renderProducts();
            renderWishlist();
            showToast(`${product.styleName} in ${product.colour} ${isRemoving ? 'removed from' : 'added to'} your wishlist.`);
            return;
        }

        const addButton = event.target.closest('[data-add-to-cart]');
        if (addButton) {
            const id = addButton.dataset.addToCart;
            const product = products.find(item => item.id === id);
            if (!product) return;
            cart[id] = (cart[id] || 0) + 1;
            if (!saveStoredValue(cartKey, cart)) return;
            renderCart();
            showToast(`${product.styleName} in ${product.colour} added to your bag.`);
        }
    });

    function applyFilters(closePanel) {
        const selectedStyle = document.querySelector('input[name="bag-style"]:checked');
        activeFilters = {
            style: selectedStyle ? selectedStyle.value : 'all',
            colours: Array.from(document.querySelectorAll('input[name="colour"]:checked'), input => input.value),
            prices: Array.from(document.querySelectorAll('input[name="price"]:checked'), input => input.value),
            inStock: hasStockInfo && availabilityInput.checked
        };
        renderProducts();
        if (closePanel) setFiltersOpen(false);
    }

    function clearFilters(closePanel) {
        document.querySelector('input[name="bag-style"][value="all"]').checked = true;
        document.querySelectorAll('.shop-filter-group input[type="checkbox"]').forEach(input => {
            input.checked = false;
        });
        activeFilters = { style: 'all', colours: [], prices: [], inStock: false };
        const pageUrl = new URL(window.location.href);
        pageUrl.searchParams.delete('style');
        window.history.replaceState(null, '', pageUrl);
        renderProducts();
        if (closePanel) setFiltersOpen(false);
    }

    availabilityInput.disabled = !hasStockInfo;
    availabilityNote.hidden = hasStockInfo;
    document.querySelectorAll('.shop-filter-group input').forEach(input => {
        input.addEventListener('change', () => applyFilters(false));
    });
    document.querySelector('.shop-apply-filters').addEventListener('click', () => applyFilters(true));
    document.querySelector('.shop-clear-filters').addEventListener('click', () => clearFilters(true));
    document.querySelector('.shop-empty-clear').addEventListener('click', () => clearFilters(false));

    document.querySelectorAll('.shop-view-button').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.shop-view-button').forEach(viewButton => {
                const isActive = viewButton === button;
                viewButton.classList.toggle('is-active', isActive);
                viewButton.setAttribute('aria-pressed', String(isActive));
            });
            catalogue.dataset.view = button.dataset.view;
        });
    });

    sortControl.addEventListener('change', renderProducts);
    filterToggle.addEventListener('click', () => setFiltersOpen(true));
    document.querySelector('.shop-filter-close').addEventListener('click', () => setFiltersOpen(false));
    filterBackdrop.addEventListener('click', () => setFiltersOpen(false));

    document.querySelectorAll('.wishlist-button, .main-navigation a[href="#wishlist"]').forEach(link => {
        link.addEventListener('click', event => {
            event.preventDefault();
            setCartOpen(false);
            setFiltersOpen(false);
            renderWishlist();
            setWishlistOpen(true);
        });
    });
    document.querySelector('.shop-wishlist-close').addEventListener('click', () => setWishlistOpen(false));
    wishlistBackdrop.addEventListener('click', () => setWishlistOpen(false));
    wishlistItems.addEventListener('click', event => {
        const removeButton = event.target.closest('[data-remove-wishlist]');
        if (!removeButton) return;
        const updatedWishlist = new Set(wishlist);
        updatedWishlist.delete(removeButton.dataset.removeWishlist);
        if (!saveWishlistIds(Array.from(updatedWishlist))) {
            showToast('Your wishlist could not be updated in this browser.');
            return;
        }
        wishlist.clear();
        updatedWishlist.forEach(id => wishlist.add(id));
        renderProducts();
        renderWishlist();
    });
    document.querySelector('.shop-cart-close').addEventListener('click', () => setCartOpen(false));
    cartBackdrop.addEventListener('click', () => setCartOpen(false));
    cartItems.addEventListener('click', event => {
        const removeButton = event.target.closest('[data-remove-cart]');
        if (!removeButton) return;
        const updatedCart = { ...cart };
        delete updatedCart[removeButton.dataset.removeCart];
        if (!saveStoredValue(cartKey, updatedCart)) return;
        Object.keys(cart).forEach(id => delete cart[id]);
        Object.assign(cart, updatedCart);
        renderCart();
    });

    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        if (!cartPanel.hidden) setCartOpen(false);
        if (!wishlistPanel.hidden) setWishlistOpen(false);
        if (filterPanel.classList.contains('is-open')) setFiltersOpen(false);
    });

    document.querySelector('.shop-newsletter-form').addEventListener('submit', event => {
        event.preventDefault();
        document.querySelector('.shop-newsletter-status').textContent =
            'Thank you for your interest. Email sign-up is not connected yet.';
        event.currentTarget.reset();
    });

    renderProducts();
    renderCart();
    renderWishlist();
    function syncWishlistFromStorage() {
        wishlist.clear();
        readWishlistIds().forEach(id => wishlist.add(id));
        renderProducts();
        renderWishlist();
    }
    window.addEventListener('storage', event => {
        if (event.key === wishlistKey) syncWishlistFromStorage();
    });
    function syncCartFromStorage() {
        Object.keys(cart).forEach(id => delete cart[id]);
        Object.assign(cart, readZeravantCart());
        renderCart();
    }
    window.addEventListener('storage', event => {
        if (event.key === cartKey) syncCartFromStorage();
    });
    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            syncWishlistFromStorage();
            syncCartFromStorage();
        }
    });
    if (window.location.hash === '#wishlist') setWishlistOpen(true);
    if (window.location.hash === '#cart') setCartOpen(true);
})();

(() => {
    const grid = document.querySelector('.wishlist-product-grid');
    if (!grid) return;

    const summary = document.querySelector('.wishlist-summary');
    const emptyState = document.querySelector('.wishlist-empty-state');
    const toast = document.querySelector('.wishlist-toast');
    let toastTimer;

    function showWishlistToast(message) {
        toast.textContent = message;
        toast.classList.add('is-visible');
        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
    }

    function wishlistProductCard(product) {
        const price = new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN',
            maximumFractionDigits: 0
        }).format(product.price);
        return `
            <article class="shop-product-card" data-product-id="${product.id}">
                <div class="shop-product-image">
                    <img src="${product.image}" alt="${product.colour} ${product.styleName} handbag" loading="lazy">
                    <button class="shop-card-wishlist is-saved" type="button"
                        data-remove-wishlist="${product.id}" aria-pressed="true"
                        aria-label="Remove ${product.colour} ${product.styleName} from wishlist">
                        <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor"
                            stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"></path>
                        </svg>
                    </button>
                </div>
                <div class="shop-product-details">
                    <p class="shop-product-style">${product.styleName}</p>
                    <h3>${product.styleName} — ${product.colour}</h3>
                    <p class="shop-product-colour">Colour: ${product.colour}</p>
                    <p class="shop-product-description">${product.description}</p>
                    <div class="shop-product-buy">
                        <span class="shop-product-price">${price}</span>
                        <button class="shop-card-add" type="button" data-add-to-cart="${product.id}"
                            aria-label="Add ${product.colour} ${product.styleName} to shopping bag">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
                                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M5 8h14l1 13H4L5 8Z"></path><path d="M9 8V6a3 3 0 0 1 6 0v2"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    function renderWishlistPage() {
        const savedIds = new Set(readWishlistIds());
        const savedProducts = zeravantProducts.filter(product => savedIds.has(product.id));
        grid.innerHTML = savedProducts.map(wishlistProductCard).join('');
        grid.hidden = savedProducts.length === 0;
        emptyState.hidden = savedProducts.length > 0;
        summary.textContent = `${savedProducts.length} saved ${savedProducts.length === 1 ? 'piece' : 'pieces'}`;
        updateWishlistHeaderLabels(savedProducts.length);
    }

    grid.addEventListener('click', event => {
        const removeButton = event.target.closest('[data-remove-wishlist]');
        if (removeButton) {
            const product = zeravantProducts.find(item => item.id === removeButton.dataset.removeWishlist);
            const updatedIds = readWishlistIds().filter(id => id !== removeButton.dataset.removeWishlist);
            if (saveWishlistIds(updatedIds)) {
                renderWishlistPage();
                if (product) showWishlistToast(`${product.styleName} in ${product.colour} removed from your wishlist.`);
            } else {
                showWishlistToast('Your wishlist could not be updated in this browser.');
            }
            return;
        }

        const addButton = event.target.closest('[data-add-to-cart]');
        if (!addButton) return;
        const product = zeravantProducts.find(item => item.id === addButton.dataset.addToCart);
        if (!product) {
            console.error('Unable to add an unknown wishlist product to the shopping bag.');
            return;
        }

        const cart = readZeravantCart();
        cart[product.id] = (cart[product.id] || 0) + 1;
        if (saveZeravantCart(cart)) {
            updateCartHeaderCount(cart);
            showWishlistToast(`${product.styleName} in ${product.colour} added to your bag.`);
        } else {
            showWishlistToast('Your shopping bag could not be updated in this browser.');
        }
    });

    window.addEventListener('storage', event => {
        if (event.key === zeravantWishlistKey) renderWishlistPage();
    });
    window.addEventListener('pageshow', renderWishlistPage);
    renderWishlistPage();
})();

(() => {
    const page = document.querySelector('.cart-page');
    if (!page) return;

    const contentGrid = page.querySelector('.cart-content-grid');
    const itemsContainer = page.querySelector('.cart-items');
    const summary = page.querySelector('.cart-summary');
    const emptyState = page.querySelector('.cart-empty-state');
    const subtotalLabel = page.querySelector('[data-cart-subtotal]');
    const totalLabel = page.querySelector('[data-cart-total]');

    function renderCartPage() {
        const cart = readZeravantCart();
        const items = getZeravantCartItems(cart);
        const subtotal = getZeravantCartSubtotal(items);

        itemsContainer.innerHTML = items.map(item => `
            <article class="cart-line-item" data-cart-product="${item.id}">
                <img class="cart-line-image" src="${item.image}" alt="${item.colour} ${item.styleName} handbag">
                <div class="cart-line-details">
                    <h2>${item.styleName}</h2>
                    <p class="cart-line-colour">Colour: ${item.colour}</p>
                    <p class="cart-line-unit-price">${formatZeravantPrice(item.price)} each</p>
                    <div class="cart-line-controls">
                        <div class="cart-quantity-control" aria-label="Quantity for ${item.styleName} in ${item.colour}">
                            <button type="button" data-cart-decrement="${item.id}" aria-label="Decrease quantity of ${item.styleName}" ${item.quantity <= 1 ? 'disabled' : ''}>−</button>
                            <output aria-live="polite">${item.quantity}</output>
                            <button type="button" data-cart-increment="${item.id}" aria-label="Increase quantity of ${item.styleName}">+</button>
                        </div>
                        <button class="cart-remove-button" type="button" data-cart-remove="${item.id}">REMOVE</button>
                    </div>
                </div>
                <p class="cart-line-subtotal"><span class="visually-hidden">Item subtotal: </span>${formatZeravantPrice(item.subtotal)}</p>
            </article>
        `).join('');

        const hasItems = items.length > 0;
        contentGrid.hidden = !hasItems;
        summary.hidden = !hasItems;
        emptyState.hidden = hasItems;
        subtotalLabel.textContent = formatZeravantPrice(subtotal);
        totalLabel.textContent = 'Unavailable';
        updateCartHeaderCount(cart);
    }

    itemsContainer.addEventListener('click', event => {
        const removeButton = event.target.closest('[data-cart-remove]');
        const incrementButton = event.target.closest('[data-cart-increment]');
        const decrementButton = event.target.closest('[data-cart-decrement]');
        const control = removeButton || incrementButton || decrementButton;
        if (!control) return;

        const productId = control.dataset.cartRemove ||
            control.dataset.cartIncrement ||
            control.dataset.cartDecrement;
        const cart = readZeravantCart();
        if (!Object.prototype.hasOwnProperty.call(cart, productId)) return;

        if (removeButton) {
            delete cart[productId];
        } else if (incrementButton) {
            cart[productId] += 1;
        } else {
            cart[productId] = Math.max(1, cart[productId] - 1);
        }

        if (saveZeravantCart(cart)) renderCartPage();
    });

    window.addEventListener('storage', event => {
        if (event.key === zeravantCartKey || event.key === null) renderCartPage();
    });
    window.addEventListener('pageshow', renderCartPage);
    renderCartPage();
})();

(() => {
    const form = document.querySelector('.checkout-form');
    if (!form) return;

    const summaryItems = document.querySelector('.checkout-items');
    const subtotalLabel = document.querySelector('[data-checkout-subtotal]');
    const shippingLabel = document.querySelector('[data-checkout-shipping]');
    const totalLabel = document.querySelector('[data-checkout-total]');
    const status = document.querySelector('.checkout-status');
    const whatsappFallback = document.querySelector('.checkout-whatsapp-fallback');
    const customerFields = [
        { field: form.elements.fullName, label: 'Full Name' },
        { field: form.elements.email, label: 'Email Address' },
        { field: form.elements.phone, label: 'Phone Number' },
        { field: form.elements.state, label: 'State' },
        { field: form.elements.city, label: 'City' },
        { field: form.elements.address, label: 'Full Delivery Address' }
    ];

    function getValidatedOrderData() {
        let cart;
        try {
            cart = JSON.parse(localStorage.getItem(zeravantCartKey) || '{}');
        } catch (error) {
            console.error('Unable to read the shopping bag for a WhatsApp order enquiry.', error);
            return { error: 'Your shopping bag could not be read. Please refresh the page and try again.' };
        }

        if (!cart || Array.isArray(cart) || typeof cart !== 'object') {
            return { error: 'Your shopping bag is invalid. Please review your bag before continuing.' };
        }

        const entries = Object.entries(cart);
        if (entries.length === 0) {
            return { error: 'Your shopping bag is empty. Add a product before preparing an order enquiry.' };
        }
        if (entries.some(([id, quantity]) =>
            !validZeravantProductIds.has(id) || !Number.isSafeInteger(quantity) || quantity <= 0
        )) {
            return { error: 'Your shopping bag contains an invalid product or quantity. Please review your bag before continuing.' };
        }

        const items = getZeravantCartItems(cart);
        const productSubtotal = getZeravantCartSubtotal(items);
        if (
            items.length !== entries.length ||
            items.some(item =>
                !Number.isFinite(item.price) ||
                item.price <= 0 ||
                !Number.isFinite(item.subtotal) ||
                item.subtotal !== item.price * item.quantity
            ) ||
            !Number.isFinite(productSubtotal) ||
            productSubtotal <= 0
        ) {
            return { error: 'Your shopping bag contains invalid product details. Please review your bag before continuing.' };
        }

        return { items, productSubtotal };
    }

    function renderCheckoutSummary() {
        const cart = readZeravantCart();
        const items = getZeravantCartItems(cart);
        const subtotal = getZeravantCartSubtotal(items);

        summaryItems.innerHTML = items.length
            ? items.map(item => `
                <article class="checkout-item">
                    <img src="${item.image}" alt="${item.colour} ${item.styleName} handbag">
                    <div>
                        <h3>${item.styleName}</h3>
                        <p>${item.colour} · Qty ${item.quantity}</p>
                        <p>${formatZeravantPrice(item.price)} each</p>
                    </div>
                    <strong>${formatZeravantPrice(item.subtotal)}</strong>
                </article>
            `).join('')
            : '<p class="checkout-empty-note">Your shopping bag is empty. <a href="shop.html">Explore the collection</a>.</p>';

        subtotalLabel.textContent = formatZeravantPrice(subtotal);
        shippingLabel.textContent = 'To be confirmed';
        totalLabel.textContent = 'To be confirmed';
        updateCartHeaderCount(cart);
    }

    form.addEventListener('submit', event => {
        event.preventDefault();

        const orderData = getValidatedOrderData();
        if (orderData.error) {
            status.textContent = orderData.error;
            return;
        }

        for (const { field, label } of customerFields) {
            const value = field.value.trim();
            if (!value) {
                field.setAttribute('aria-invalid', 'true');
                field.focus();
                status.textContent = `${label} is required. Please complete this field.`;
                return;
            }
            if (field.type === 'email' && !field.validity.valid) {
                field.setAttribute('aria-invalid', 'true');
                field.focus();
                status.textContent = 'Enter a valid email address.';
                return;
            }
            field.removeAttribute('aria-invalid');
        }

        const { items, productSubtotal } = orderData;
        const customer = Object.fromEntries(customerFields.map(({ field }) => [
            field.name,
            field.value.trim()
        ]));
        const productLines = items.map((item, index) =>
            `${index + 1}. ${item.styleName} — ${item.colour}\n` +
            `   Quantity: ${item.quantity}\n` +
            `   Unit price: ${formatZeravantPrice(item.price)}\n` +
            `   Item subtotal: ${formatZeravantPrice(item.subtotal)}`
        ).join('\n\n');
        const message = [
            'ZERAVANT — NEW ORDER ENQUIRY',
            '',
            'Customer Details:',
            `Full name: ${customer.fullName}`,
            `Email: ${customer.email}`,
            `Phone number: ${customer.phone}`,
            '',
            'Order Details:',
            productLines,
            `Product subtotal: ${formatZeravantPrice(productSubtotal)}`,
            '',
            'Delivery Details:',
            `State: ${customer.state}`,
            `City: ${customer.city}`,
            `Full delivery address: ${customer.address}`,
            '',
            'Shipping Fee: To be confirmed.',
            '',
            'Final Order Total: To be confirmed after the delivery fee is established.',
            '',
            'Please confirm product availability and provide the delivery fee and payment instructions. Thank you for choosing ZERAVANT.'
        ].join('\n');
        const whatsappUrl = createWhatsAppUrl(message);

        try {
            const whatsappWindow = window.open(whatsappUrl, '_blank');
            if (whatsappWindow) {
                whatsappWindow.opener = null;
                whatsappFallback.hidden = true;
                status.textContent = 'WhatsApp opened with your order enquiry. Review the message and press Send to complete your enquiry.';
            } else {
                whatsappFallback.href = whatsappUrl;
                whatsappFallback.hidden = false;
                status.textContent = 'WhatsApp could not be opened automatically. Use the link below to open your prepared enquiry.';
            }
        } catch (error) {
            console.error('Unable to open the WhatsApp order enquiry.', error);
            whatsappFallback.href = whatsappUrl;
            whatsappFallback.hidden = false;
            status.textContent = 'WhatsApp could not be opened automatically. Use the link below to open your prepared enquiry.';
        }
    });

    form.addEventListener('input', () => {
        status.textContent = '';
        whatsappFallback.hidden = true;
        customerFields.forEach(({ field }) => field.removeAttribute('aria-invalid'));
    });
    window.addEventListener('storage', event => {
        if (event.key === zeravantCartKey || event.key === null) renderCheckoutSummary();
    });
    window.addEventListener('pageshow', renderCheckoutSummary);
    renderCheckoutSummary();
})();

(() => {
    const layout = document.querySelector('.product-details-layout');
    if (!layout) return;

    const notFound = document.querySelector('.product-not-found');
    const relatedSection = document.querySelector('.product-related');
    const mainImage = layout.querySelector('.product-gallery-image');
    const thumbnails = layout.querySelector('.product-gallery-thumbnails');
    const imageCounter = layout.querySelector('.product-gallery-counter');
    const colourwayOptions = layout.querySelector('.product-colourway-options');
    const relatedGrid = relatedSection.querySelector('.product-related-grid');
    const quantityOutput = layout.querySelector('.product-quantity-value');
    const decrementButton = layout.querySelector('.product-quantity-decrement');
    const incrementButton = layout.querySelector('.product-quantity-increment');
    const wishlistButton = layout.querySelector('.product-wishlist-button');
    const addToBagButton = layout.querySelector('.product-add-to-bag');
    const whatsappLink = layout.querySelector('.product-whatsapp-link');
    const status = layout.querySelector('.product-action-status');
    let activeProduct = null;
    let quantity = 1;
    let galleryTimer;
    let statusTimer;

    function productDisplayName(product) {
        return `${product.colour} ${product.styleName} Bag`;
    }

    function showStatus(message) {
        status.textContent = message;
        window.clearTimeout(statusTimer);
        statusTimer = window.setTimeout(() => {
            if (status.textContent === message) status.textContent = '';
        }, 3200);
    }

    function updateQuantityControls() {
        quantityOutput.textContent = String(quantity);
        decrementButton.disabled = quantity <= 1;
    }

    function renderGallery(product) {
        const photographs = [
            {
                src: product.image,
                alt: `${product.colour} ${product.styleName} handbag`
            },
            {
                src: product.modelImage,
                alt: `Model carrying the ${product.colour} ${product.styleName} handbag`
            }
        ];

        thumbnails.innerHTML = photographs.map((photograph, index) => `
            <button class="product-gallery-thumbnail" type="button" data-gallery-index="${index}"
                aria-pressed="${index === 0}" aria-label="${index === 0 ? 'Product photograph' : 'Model photograph'}">
                <img src="${photograph.src}" alt="" loading="${index === 0 ? 'eager' : 'lazy'}">
            </button>
        `).join('');

        function setActiveImage(index) {
            window.clearTimeout(galleryTimer);
            mainImage.classList.add('is-changing');
            galleryTimer = window.setTimeout(() => {
                mainImage.src = photographs[index].src;
                mainImage.alt = photographs[index].alt;
                imageCounter.textContent = `${index + 1} / ${photographs.length}`;
                thumbnails.querySelectorAll('.product-gallery-thumbnail').forEach((button, buttonIndex) => {
                    button.setAttribute('aria-pressed', String(buttonIndex === index));
                });
                mainImage.classList.remove('is-changing');
            }, 100);
        }

        thumbnails.onclick = event => {
            const button = event.target.closest('[data-gallery-index]');
            if (button) setActiveImage(Number(button.dataset.galleryIndex));
        };
        mainImage.src = photographs[0].src;
        mainImage.alt = photographs[0].alt;
        imageCounter.textContent = `1 / ${photographs.length}`;
        mainImage.classList.remove('is-changing');
        thumbnails.querySelectorAll('.product-gallery-thumbnail').forEach((button, index) => {
            button.setAttribute('aria-pressed', String(index === 0));
        });
        return setActiveImage;
    }

    function renderWishlistButton() {
        if (!activeProduct) return;
        const isSaved = readWishlistIds().includes(activeProduct.id);
        wishlistButton.classList.toggle('is-saved', isSaved);
        wishlistButton.setAttribute('aria-pressed', String(isSaved));
        wishlistButton.setAttribute(
            'aria-label',
            `${isSaved ? 'Remove' : 'Add'} ${productDisplayName(activeProduct)} ${isSaved ? 'from' : 'to'} wishlist`
        );
        const path = wishlistButton.querySelector('path');
        path.setAttribute('fill', isSaved ? 'currentColor' : 'none');
    }

    function renderColourways(product) {
        const sameStyle = zeravantProducts.filter(item => item.style === product.style);
        colourwayOptions.innerHTML = sameStyle.map(item => `
            <a class="product-colourway-link" href="${zeravantProductUrl(item)}"
                aria-current="${item.id === product.id ? 'true' : 'false'}"
                aria-label="${item.colour === product.colour ? `${item.colour}, selected` : `${item.colour} ${item.styleName}`}">
                <img src="${item.image}" alt="" loading="lazy">
                <span>${item.colour}</span>
            </a>
        `).join('');
        layout.querySelector('.product-colourways-current').textContent = `Selected: ${product.colour}`;
    }

    function renderRelatedProducts(product) {
        const recommendations = zeravantProducts.filter(item => item.style !== product.style).slice(0, 3);
        relatedGrid.innerHTML = recommendations.map(item => `
            <a class="product-related-card" href="${zeravantProductUrl(item)}">
                <img src="${item.image}" alt="${item.colour} ${item.styleName} handbag" loading="lazy">
                <span class="product-related-copy">
                    <span>${item.styleName}</span>
                    <strong>${item.colour} ${item.styleName} Bag</strong>
                    <span>${formatZeravantPrice(item.price)}</span>
                </span>
            </a>
        `).join('');
    }

    function renderProductFromLocation() {
        const pageId = new URLSearchParams(window.location.search).get('id');
        const product = zeravantProductByPageId.get(pageId);

        if (!product) {
            activeProduct = null;
            layout.hidden = true;
            relatedSection.hidden = true;
            notFound.hidden = false;
            document.title = 'Product Not Found | ZERAVANT';
            document.querySelector('.product-breadcrumb-current').textContent = 'Product not found';
            return;
        }

        activeProduct = product;
        quantity = 1;
        notFound.hidden = true;
        layout.hidden = false;
        relatedSection.hidden = false;
        document.title = `${productDisplayName(product)} | ZERAVANT`;
        document.querySelector('meta[name="description"]').content =
            `${product.description} Discover the ${product.colour} ${product.styleName} from ZERAVANT.`;
        document.querySelector('.product-breadcrumb-current').textContent = product.styleName;
        layout.querySelector('.product-collection-label').textContent = product.styleName.toUpperCase();
        layout.querySelector('#product-title').textContent = productDisplayName(product);
        layout.querySelector('.product-colour-label').textContent = `Colour: ${product.colour}`;
        layout.querySelector('.product-price').textContent = formatZeravantPrice(product.price);
        layout.querySelector('.product-description').textContent = product.description;
        layout.querySelector('.product-spec-style').textContent = product.styleName;
        layout.querySelector('.product-spec-colour').textContent = product.colour;
        whatsappLink.href = createWhatsAppUrl(
            `Hello ZERAVANT, I'm interested in the ${productDisplayName(product)}. Please share more details.`
        );
        updateQuantityControls();
        renderGallery(product);
        renderColourways(product);
        renderWishlistButton();
        renderRelatedProducts(product);
        status.textContent = '';
    }

    decrementButton.addEventListener('click', () => {
        quantity = Math.max(1, quantity - 1);
        updateQuantityControls();
    });

    incrementButton.addEventListener('click', () => {
        quantity += 1;
        updateQuantityControls();
    });

    addToBagButton.addEventListener('click', () => {
        if (!activeProduct) return;
        const cart = readZeravantCart();
        cart[activeProduct.id] = (cart[activeProduct.id] || 0) + quantity;
        if (!saveZeravantCart(cart)) {
            showStatus('Your shopping bag could not be updated in this browser.');
            return;
        }
        updateCartHeaderCount(cart);
        showStatus(`${quantity} ${productDisplayName(activeProduct)}${quantity === 1 ? '' : 's'} added to your bag.`);
    });

    wishlistButton.addEventListener('click', () => {
        if (!activeProduct) return;
        const savedIds = readWishlistIds();
        const isRemoving = savedIds.includes(activeProduct.id);
        const updatedIds = isRemoving
            ? savedIds.filter(id => id !== activeProduct.id)
            : [...savedIds, activeProduct.id];
        if (!saveWishlistIds(updatedIds)) {
            showStatus('Your wishlist could not be updated in this browser.');
            return;
        }
        updateWishlistHeaderLabels(updatedIds.length);
        renderWishlistButton();
        showStatus(`${productDisplayName(activeProduct)} ${isRemoving ? 'removed from' : 'added to'} your wishlist.`);
    });

    window.addEventListener('storage', event => {
        if (event.key === zeravantWishlistKey || event.key === null) renderWishlistButton();
        if (event.key === zeravantCartKey || event.key === null) updateCartHeaderCount(readZeravantCart());
    });
    window.addEventListener('popstate', renderProductFromLocation);
    window.addEventListener('pageshow', renderProductFromLocation);
    renderProductFromLocation();
})();

