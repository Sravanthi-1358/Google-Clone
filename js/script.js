// ===================================
// GOOGLE HOMEPAGE CLONE - COMPLETE JAVASCRIPT
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    setupDarkMode();
    console.log('Google Homepage Clone - Ready!');
}

// ============ DARK MODE SETUP ============
function setupDarkMode() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
        document.body.classList.add('dark-mode');
    }
}

// ============ EVENT LISTENERS SETUP ============
function setupEventListeners() {
    // Main Page Elements
    const searchInput = document.querySelector('.search-input');
    const clearBtn = document.querySelector('.clear-btn');
    const voiceBtn = document.querySelector('.voice-btn');
    const lensBtn = document.querySelector('.lens-btn');
    const searchButtons = document.querySelectorAll('.btn');
    const appsMenuBtn = document.querySelector('.apps-menu-btn');
    const profileBtn = document.querySelector('.profile-btn');
    const closeDropdownBtn = document.querySelector('.close-dropdown');
    const appsDropdown = document.getElementById('appsDropdown');
    const signinBtn = document.querySelector('.signin-btn');

    // Results Page Elements
    const searchInputResults = document.getElementById('searchInputResults');
    const searchSubmitBtn = document.querySelector('.search-submit-btn');

    // ===== Search Box Functionality =====
    if (searchInput && clearBtn) {
        searchInput.addEventListener('input', handleSearchInput);
        clearBtn.addEventListener('click', handleClearSearch);
        searchInput.addEventListener('focus', handleSearchFocus);
        searchInput.addEventListener('blur', handleSearchBlur);
    }

    // ===== Search Input on Enter =====
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleMainSearch(e);
            }
        });
    }

    // ===== Main Search Buttons =====
    searchButtons.forEach(button => {
        if (button.classList.contains('btn-primary') || button.classList.contains('btn-secondary')) {
            button.addEventListener('click', handleMainSearch);
        }
    });

    // ===== Voice Search =====
    if (voiceBtn) {
        voiceBtn.addEventListener('click', handleVoiceSearch);
    }

    // ===== Google Lens =====
    if (lensBtn) {
        lensBtn.addEventListener('click', handleGoogleLens);
    }

    // ===== Apps Menu =====
    if (appsMenuBtn) {
        appsMenuBtn.addEventListener('click', toggleAppsMenu);
    }
    if (closeDropdownBtn) {
        closeDropdownBtn.addEventListener('click', closeAppsMenu);
    }
    document.addEventListener('click', handleDocumentClick);

    // ===== Sign In Button =====
    if (signinBtn) {
        signinBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('signInModal');
        });
    }

    // ===== Profile Button =====
    if (profileBtn) {
        profileBtn.addEventListener('click', handleProfileButtonClick);
    }

    // ===== Keyboard Shortcuts =====
    document.addEventListener('keydown', handleKeyboardShortcuts);

    // ===== Search Results Page =====
    if (searchSubmitBtn) {
        searchSubmitBtn.addEventListener('click', handleSearchSubmit);
    }
    if (searchInputResults) {
        searchInputResults.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearchSubmit();
        });
    }

    // ===== Footer Links (Already handled with onclick in HTML) =====
    // Privacy, Terms, About, Settings modals are opened via onclick in HTML
}

// ============ SEARCH INPUT HANDLERS ============
function handleSearchInput(e) {
    const clearBtn = document.querySelector('.clear-btn');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (this.value.length > 0) {
        if (clearBtn) clearBtn.style.display = 'flex';
        if (searchSuggestions) searchSuggestions.style.display = 'block';
    } else {
        if (clearBtn) clearBtn.style.display = 'none';
        if (searchSuggestions) searchSuggestions.style.display = 'none';
    }
}

function handleClearSearch(e) {
    e.preventDefault();
    const searchInput = document.querySelector('.search-input');
    const clearBtn = document.querySelector('.clear-btn');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
    }
    if (clearBtn) clearBtn.style.display = 'none';
    if (searchSuggestions) searchSuggestions.style.display = 'none';
}

function handleSearchFocus() {
    const searchSuggestions = document.getElementById('searchSuggestions');
    if (this.value.length > 0 && searchSuggestions) {
        searchSuggestions.style.display = 'block';
    }
}

function handleSearchBlur() {
    const searchSuggestions = document.getElementById('searchSuggestions');
    setTimeout(() => {
        if (searchSuggestions) searchSuggestions.style.display = 'none';
    }, 200);
}

// ============ SEARCH FUNCTIONALITY ============
function handleMainSearch(e) {
    e.preventDefault();
    const searchInput = document.querySelector('.search-input');
    if (searchInput && searchInput.value.trim()) {
        performSearch(searchInput.value.trim());
    }
}

function handleSearchSubmit() {
    const searchInputResults = document.getElementById('searchInputResults');
    if (searchInputResults && searchInputResults.value.trim()) {
        performSearch(searchInputResults.value.trim());
    }
}

function performSearch(query) {
    // Get results from data.js
    const results = getSearchResults(query);
    displaySearchResults(query, results);
}

function displaySearchResults(query, results) {
    const resultsPage = document.getElementById('searchResultsPage');
    const resultsList = document.getElementById('resultsList');
    const resultStats = document.getElementById('resultStats');
    const searchInputResults = document.getElementById('searchInputResults');
    const mainContainer = document.querySelector('.main-container');

    // Hide main page, show results
    if (mainContainer) mainContainer.style.display = 'none';
    if (resultsPage) resultsPage.style.display = 'flex';
    if (searchInputResults) searchInputResults.value = query;

    // Update stats
    if (resultStats) {
        resultStats.textContent = `About ${results.length} results (0.${Math.floor(Math.random() * 99)} seconds)`;
    }

    // Clear previous results
    if (resultsList) resultsList.innerHTML = '';

    // Populate results
    results.forEach(result => {
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        resultItem.innerHTML = `
            <div class="result-url">${result.url}</div>
            <div class="result-title">${result.title}</div>
            <div class="result-description">${result.description}</div>
        `;
        resultItem.addEventListener('click', () => {
            console.log('Clicked on: ' + result.title);
            alert(`Opened: ${result.title}\n\nURL: ${result.url}\n\n(In a real Google, this would navigate to the link)`);
        });
        if (resultsList) resultsList.appendChild(resultItem);
    });
}

function goBackToHomepage() {
    const resultsPage = document.getElementById('searchResultsPage');
    const mainContainer = document.querySelector('.main-container');
    
    if (resultsPage) resultsPage.style.display = 'none';
    if (mainContainer) mainContainer.style.display = 'flex';
}

// ============ VOICE SEARCH ============
function handleVoiceSearch(e) {
    e.preventDefault();
    alert('🎤 Voice Search Activated!\n\n(In a real app, speech recognition would start here)');
}

// ============ GOOGLE LENS ============
function handleGoogleLens(e) {
    e.preventDefault();
    alert('📷 Google Lens\n\n(In a real app, you could upload an image to search)');
}

// ============ APPS MENU ============
function toggleAppsMenu(e) {
    e.stopPropagation();
    const appsDropdown = document.getElementById('appsDropdown');
    if (appsDropdown) {
        appsDropdown.classList.toggle('active');
    }
}

function closeAppsMenu(e) {
    e.stopPropagation();
    const appsDropdown = document.getElementById('appsDropdown');
    if (appsDropdown) {
        appsDropdown.classList.remove('active');
    }
}

function handleDocumentClick(e) {
    const appsMenuBtn = document.querySelector('.apps-menu-btn');
    const appsDropdown = document.getElementById('appsDropdown');
    
    if (appsDropdown && !appsDropdown.contains(e.target) && e.target !== appsMenuBtn) {
        appsDropdown.classList.remove('active');
    }
}

// ============ KEYBOARD SHORTCUTS ============
function handleKeyboardShortcuts(e) {
    const searchInput = document.querySelector('.search-input');
    const appsDropdown = document.getElementById('appsDropdown');

    // Slash to focus search
    if (e.key === '/' && searchInput && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
    }

    // Escape to close menus/clear
    if (e.key === 'Escape') {
        if (searchInput && searchInput.value) {
            searchInput.value = '';
            const clearBtn = document.querySelector('.clear-btn');
            if (clearBtn) clearBtn.style.display = 'none';
        } else {
            if (searchInput) searchInput.blur();
        }
        if (appsDropdown) appsDropdown.classList.remove('active');
        closeAllModals();
    }
}

// ============ SIGN IN ============
function handleSignIn(event) {
    if (event) {
        event.preventDefault();
    }
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Check credentials
    if (users[email] && users[email].password === password) {
        currentUser = users[email];
        closeModal('signInModal');
        showProfilePage();
    } else {
        alert('Invalid credentials!\n\nTry:\nEmail: demo@gmail.com\nPassword: demo');
    }
}

function handleLogout() {
    currentUser = null;
    closeModal('profilePageModal');
    alert('Logged out successfully!');
}

function handleProfileButtonClick() {
    if (currentUser) {
        showProfilePage();
    } else {
        openModal('signInModal');
    }
}

function showProfilePage() {
    if (!currentUser) return;
    
    const profileHeader = document.getElementById('profileHeader');
    const userInitial = currentUser.name.charAt(0).toUpperCase();
    
    if (profileHeader) {
        profileHeader.innerHTML = `
            <div class="profile-avatar-large">${userInitial}</div>
            <div class="profile-name">${currentUser.name}</div>
            <div class="profile-email">${currentUser.email}</div>
        `;
    }
    
    showProfileSection('account');
    openModal('profilePageModal');
}

function showProfileSection(section) {
    const profileSectionContent = document.getElementById('profileSectionContent');
    const menuItems = document.querySelectorAll('.profile-menu-item');
    
    // Update active button
    menuItems.forEach(item => item.classList.remove('active'));
    document.querySelector(`[onclick="showProfileSection('${section}')"]`)?.classList.add('active');
    
    let content = '';
    
    if (section === 'account') {
        content = `
            <h3>Account Information</h3>
            <div class="profile-info-item">
                <span class="profile-info-label">Name:</span>
                <span class="profile-info-value">${currentUser.name}</span>
            </div>
            <div class="profile-info-item">
                <span class="profile-info-label">Email:</span>
                <span class="profile-info-value">${currentUser.email}</span>
            </div>
            <div class="profile-info-item">
                <span class="profile-info-label">Account Type:</span>
                <span class="profile-info-value">Google Account</span>
            </div>
            <div class="profile-info-item">
                <span class="profile-info-label">Status:</span>
                <span class="profile-info-value">Active ✓</span>
            </div>
        `;
    } else if (section === 'security') {
        content = `
            <h3>Security & Privacy</h3>
            <div class="profile-info-item">
                <span class="profile-info-label">Two-Factor Authentication:</span>
                <span class="profile-info-value">Enabled</span>
            </div>
            <div class="profile-info-item">
                <span class="profile-info-label">Recovery Email:</span>
                <span class="profile-info-value">${currentUser.email}</span>
            </div>
            <div class="profile-info-item">
                <span class="profile-info-label">Last Password Change:</span>
                <span class="profile-info-value">30 days ago</span>
            </div>
            <div class="profile-info-item">
                <span class="profile-info-label">Active Devices:</span>
                <span class="profile-info-value">3</span>
            </div>
        `;
    } else if (section === 'preferences') {
        content = `
            <h3>Search Preferences</h3>
            <div class="profile-info-item">
                <span class="profile-info-label">Language:</span>
                <span class="profile-info-value">English</span>
            </div>
            <div class="profile-info-item">
                <span class="profile-info-label">Region:</span>
                <span class="profile-info-value">India</span>
            </div>
            <div class="profile-info-item">
                <span class="profile-info-label">SafeSearch:</span>
                <span class="profile-info-value">Enabled</span>
            </div>
            <div class="profile-info-item">
                <span class="profile-info-label">Search History:</span>
                <span class="profile-info-value">Enabled</span>
            </div>
        `;
    }
    
    if (profileSectionContent) {
        profileSectionContent.innerHTML = content;
    }
}

// ============ MODAL FUNCTIONS ============
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('modalOverlay');
    
    if (modal) {
        modal.style.display = 'block';
    }
    if (overlay) {
        overlay.classList.add('active');
    }
    
    // Scroll to top
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    
    if (modal) {
        modal.style.display = 'none';
    }
    
    // Check if any modal is still open
    const openModals = document.querySelectorAll('.modal[style*="display: block"]');
    if (openModals.length === 0) {
        closeAllModals();
    }
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    const overlay = document.getElementById('modalOverlay');
    
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
    
    if (overlay) {
        overlay.classList.remove('active');
    }
    
    document.body.style.overflow = 'auto';
}

// ============ SETTINGS ============
function saveSettings() {
    const safeSearch = document.getElementById('safeSearch').checked;
    const historyTracking = document.getElementById('historyTracking').checked;
    const personalization = document.getElementById('personalization').checked;
    const language = document.getElementById('language').value;
    const region = document.getElementById('region').value;
    
    // In a real app, these would be saved to a server
    console.log('Settings saved:', {
        safeSearch,
        historyTracking,
        personalization,
        language,
        region
    });
    
    alert('Settings saved successfully!');
    closeModal('settingsModal');
}

// ============ PUBLIC GLOBAL FUNCTIONS ============
window.openModal = openModal;
window.closeModal = closeModal;
window.closeAllModals = closeAllModals;
window.handleSignIn = handleSignIn;
window.handleLogout = handleLogout;
window.showProfileSection = showProfileSection;
window.saveSettings = saveSettings;
window.goBackToHomepage = goBackToHomepage;

