/**
 * Main JavaScript file for Resumly website
 * Works with all pages including sign-in functionality
 * With fixed navigation to templates page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Fix navigation first - highest priority
    setupNavigation();
    
    // Initialize common elements for all pages
    initAuthButtons();
    
    // Detect current page and initialize specific functionality
    if (document.querySelector('.templates-container')) {
        // Templates page
        initTemplatesPage();
    } else if (document.querySelector('.resume-builder')) {
        // Resume builder page
        initBuilderPage();
    } else if (document.querySelector('.contact-form')) {
        // Contact page
        initContactPage();
    } else if (document.querySelector('.about-section')) {
        // About page
        initAboutPage();
    } else {
        // Home page (default)
        initHomePage();
    }
    
    // Add test navigation button in development mode
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        addTestNavigationButtons();
    }
});

/**
 * Set up navigation with direct links
 */
function setupNavigation() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Get all navigation links and ensure they work correctly
    const allLinks = document.querySelectorAll('a');
    
    allLinks.forEach(link => {
        const href = link.getAttribute('href');
        
        // Only process internal page links
        if (href && href.endsWith('.html')) {
            // Remove any existing click handlers by cloning and replacing
            const newLink = link.cloneNode(true);
            if (link.parentNode) {
                link.parentNode.replaceChild(newLink, link);
            }
            
            // Add direct navigation handler
            newLink.addEventListener('click', function(e) {
                console.log(`Navigating to: ${href}`);
                window.location.href = href;
                e.preventDefault(); // Prevent default to use our custom navigation
            });
        }
    });
    
    // Special handling for templates link
    const templatesLinks = document.querySelectorAll('a[href="templates.html"]');
    templatesLinks.forEach(link => {
        link.onclick = function(e) {
            e.preventDefault();
            console.log('Templates link clicked, navigating directly');
            window.location.href = 'templates.html';
            return false;
        };
    });
    
    // Highlight active nav item
    highlightActiveNavItem();
}

/**
 * Highlight the active navigation item based on current page
 */
function highlightActiveNavItem() {
    const currentPath = window.location.pathname;
    const navItems = document.querySelectorAll('.nav-links a');
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (!href) return;
        
        // Remove any existing active class
        item.classList.remove('active');
        
        // Check if this is the current page
        if (currentPath.endsWith(href) || 
            (currentPath.endsWith('/') && href === 'index.html') ||
            (currentPath.endsWith(href.split('.')[0]))) {
            item.classList.add('active');
        }
    });
}

/**
 * Add test navigation buttons during development
 */
function addTestNavigationButtons() {
    const testNav = document.createElement('div');
    testNav.className = 'test-navigation';
    testNav.style.cssText = 'position:fixed; bottom:20px; right:20px; z-index:9999; background:rgba(0,0,0,0.7); padding:10px; border-radius:5px;';
    
    const pages = ['index.html', 'templates.html', 'builder.html', 'about.html', 'contact.html'];
    
    pages.forEach(page => {
        const btn = document.createElement('button');
        btn.textContent = page.split('.')[0].charAt(0).toUpperCase() + page.split('.')[0].slice(1);
        btn.style.cssText = 'margin:5px; padding:8px 12px; background:#3b26b2; color:white; border:none; border-radius:4px; cursor:pointer;';
        btn.onclick = function() {
            window.location.href = page;
        };
        testNav.appendChild(btn);
    });
    
    document.body.appendChild(testNav);
}

/**
 * Initialize authentication buttons and modals
 */
function initAuthButtons() {
    const signInBtn = document.querySelector('.sign-in-btn');
    const signUpBtn = document.querySelector('.sign-up-btn');
    
    // Sign In button click
    if (signInBtn) {
        signInBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showAuthModal('signin');
        });
    }
    
    // Sign Up button click
    if (signUpBtn) {
        signUpBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showAuthModal('signup');
        });
    }
    
    // Close modal when clicking outside
    document.addEventListener('click', function(e) {
        const modal = document.querySelector('.auth-modal');
        if (modal && e.target.classList.contains('modal-overlay')) {
            closeAuthModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAuthModal();
        }
    });
}

/**
 * Show authentication modal (sign in or sign up)
 */
function showAuthModal(type) {
    // Remove existing modal if any
    const existingModal = document.querySelector('.auth-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    
    // Create modal container
    const modal = document.createElement('div');
    modal.className = 'auth-modal';
    
    // Set modal content based on type
    if (type === 'signin') {
        modal.innerHTML = `
            <div class="modal-header">
                <h2>Sign In</h2>
                <button class="close-modal">&times;</button>
            </div>
            <form class="auth-form" id="signin-form">
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" required>
                </div>
                <div class="form-group remember-me">
                    <input type="checkbox" id="remember" name="remember">
                    <label for="remember">Remember me</label>
                    <a href="#" class="forgot-password">Forgot Password?</a>
                </div>
                <button type="submit" class="submit-btn">Sign In</button>
                <div class="auth-switch">
                    Don't have an account? <a href="#" class="switch-to-signup">Sign Up</a>
                </div>
            </form>
        `;
    } else {
        modal.innerHTML = `
            <div class="modal-header">
                <h2>Create Account</h2>
                <button class="close-modal">&times;</button>
            </div>
            <form class="auth-form" id="signup-form">
                <div class="form-group">
                    <label for="name">Full Name</label>
                    <input type="text" id="name" name="name" required>
                </div>
                <div class="form-group">
                    <label for="signup-email">Email</label>
                    <input type="email" id="signup-email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="signup-password">Password</label>
                    <input type="password" id="signup-password" name="password" required>
                </div>
                <div class="form-group">
                    <label for="confirm-password">Confirm Password</label>
                    <input type="password" id="confirm-password" name="confirm-password" required>
                </div>
                <div class="form-group terms">
                    <input type="checkbox" id="terms" name="terms" required>
                    <label for="terms">I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></label>
                </div>
                <button type="submit" class="submit-btn">Create Account</button>
                <div class="auth-switch">
                    Already have an account? <a href="#" class="switch-to-signin">Sign In</a>
                </div>
            </form>
        `;
    }
    
    // Append modal to overlay
    modalOverlay.appendChild(modal);
    
    // Append overlay to body
    document.body.appendChild(modalOverlay);
    
    // Prevent body scrolling
    document.body.style.overflow = 'hidden';
    
    // Add event listeners
    const closeBtn = modal.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeAuthModal);
    }
    
    // Switch between sign in and sign up
    const switchToSignup = modal.querySelector('.switch-to-signup');
    if (switchToSignup) {
        switchToSignup.addEventListener('click', function(e) {
            e.preventDefault();
            showAuthModal('signup');
        });
    }
    
    const switchToSignin = modal.querySelector('.switch-to-signin');
    if (switchToSignin) {
        switchToSignin.addEventListener('click', function(e) {
            e.preventDefault();
            showAuthModal('signin');
        });
    }
    
    // Form submission
    const form = modal.querySelector('.auth-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            const isValid = validateAuthForm(form);
            
            if (isValid) {
                // Simulate form submission
                const submitBtn = form.querySelector('.submit-btn');
                submitBtn.textContent = 'Processing...';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    closeAuthModal();
                    showNotification(type === 'signin' ? 'Signed in successfully!' : 'Account created successfully!', 'success');
                }, 1500);
            }
        });
    }
}

/**
 * Close authentication modal
 */
function closeAuthModal() {
    const modalOverlay = document.querySelector('.modal-overlay');
    if (modalOverlay) {
        modalOverlay.remove();
    }
    
    // Restore body scrolling
    document.body.style.overflow = '';
}

/**
 * Validate authentication form
 */
function validateAuthForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required]');
    
    // Clear previous errors
    form.querySelectorAll('.error-message').forEach(el => el.remove());
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    
    // Check required fields
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showInputError(input, 'This field is required');
            isValid = false;
        }
    });
    
    // Validate email format
    const emailInput = form.querySelector('input[type="email"]');
    if (emailInput && emailInput.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            showInputError(emailInput, 'Please enter a valid email address');
            isValid = false;
        }
    }
    
    // Validate password length
    const passwordInput = form.querySelector('input[name="password"]');
    if (passwordInput && passwordInput.value.trim()) {
        if (passwordInput.value.length < 8) {
            showInputError(passwordInput, 'Password must be at least 8 characters');
            isValid = false;
        }
    }
    
    // Check password confirmation
    const confirmInput = form.querySelector('input[name="confirm-password"]');
    if (confirmInput && passwordInput && confirmInput.value.trim() && passwordInput.value.trim()) {
        if (confirmInput.value !== passwordInput.value) {
            showInputError(confirmInput, 'Passwords do not match');
            isValid = false;
        }
    }
    
    // Check terms checkbox
    const termsCheckbox = form.querySelector('input[name="terms"]');
    if (termsCheckbox && !termsCheckbox.checked) {
        showInputError(termsCheckbox, 'You must agree to the terms');
        isValid = false;
    }
    
    return isValid;
}

/**
 * Show error message for form input
 */
function showInputError(input, message) {
    input.classList.add('error');
    
    const errorMsg = document.createElement('div');
    errorMsg.className = 'error-message';
    errorMsg.textContent = message;
    
    // Insert after input or its parent label
    const parent = input.type === 'checkbox' ? input.parentElement : input.parentElement;
    parent.appendChild(errorMsg);
}

/**
 * Show notification message
 */
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-notification';
    closeBtn.innerHTML = '&times;';
    closeBtn.addEventListener('click', () => notification.remove());
    notification.appendChild(closeBtn);
    
    // Add to document
    document.body.appendChild(notification);
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        notification.classList.add('hiding');
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

/**
 * TEMPLATES PAGE FUNCTIONALITY
 */
function initTemplatesPage() {
    console.log('Templates page initialized');
    
    // Horizontal scrolling for templates
    const scrollContainer = document.querySelector('.templates-scroll');
    const scrollLeftBtn = document.getElementById('scroll-left');
    const scrollRightBtn = document.getElementById('scroll-right');
    
    if (scrollContainer) {
        const scrollAmount = 350;
        
        // Add scroll buttons if they don't exist
        if (!scrollLeftBtn && !scrollRightBtn) {
            const scrollControls = document.createElement('div');
            scrollControls.className = 'scroll-controls';
            scrollControls.innerHTML = `
                <button id="scroll-left" class="scroll-btn left">←</button>
                <button id="scroll-right" class="scroll-btn right">→</button>
            `;
            scrollContainer.parentNode.appendChild(scrollControls);
            
            // Get the newly created buttons
            const newScrollLeftBtn = document.getElementById('scroll-left');
            const newScrollRightBtn = document.getElementById('scroll-right');
            
            if (newScrollLeftBtn) {
                newScrollLeftBtn.addEventListener('click', () => {
                    scrollContainer.scrollBy({
                        left: -scrollAmount,
                        behavior: 'smooth'
                    });
                });
            }
            
            if (newScrollRightBtn) {
                newScrollRightBtn.addEventListener('click', () => {
                    scrollContainer.scrollBy({
                        left: scrollAmount,
                        behavior: 'smooth'
                    });
                });
            }
        } else if (scrollLeftBtn && scrollRightBtn) {
            // Use existing buttons
            scrollLeftBtn.addEventListener('click', () => {
                scrollContainer.scrollBy({
                    left: -scrollAmount,
                    behavior: 'smooth'
                });
            });
            
            scrollRightBtn.addEventListener('click', () => {
                scrollContainer.scrollBy({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            });
        }
        
        // Touch swipe support
        let touchStartX = 0;
        let touchEndX = 0;
        
        scrollContainer.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        scrollContainer.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            
            if (touchEndX < touchStartX - 50) {
                // Swipe left
                scrollContainer.scrollBy({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            } else if (touchEndX > touchStartX + 50) {
                // Swipe right
                scrollContainer.scrollBy({
                    left: -scrollAmount,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Category tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    const templateItems = document.querySelectorAll('.template-item');
    
    if (categoryTabs.length > 0) {
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Update active tab
                categoryTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Get category
                const category = this.textContent.trim().toLowerCase();
                
                // Filter templates
                if (category === 'all templates') {
                    templateItems.forEach(item => {
                        item.style.display = 'flex';
                    });
                } else {
                    templateItems.forEach(item => {
                        // This is a simplified filter - in a real app, you'd use data attributes
                        const shouldShow = Math.random() > 0.3;
                        item.style.display = shouldShow ? 'flex' : 'none';
                    });
                }
            });
        });
    }
    
    // Template item animations
    if (templateItems.length > 0) {
        templateItems.forEach((item, index) => {
            // Set initial state
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            
            // Animate in with staggered delay
            setTimeout(() => {
                item.style.transition = 'all 0.5s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }
    
    // Customize button click
    const customizeButtons = document.querySelectorAll('.customize-btn');
    if (customizeButtons.length > 0) {
        customizeButtons.forEach(button => {
            button.addEventListener('click', function() {
                const templateName = this.closest('.template-item').querySelector('.template-name').textContent;
                showNotification(`Template "${templateName}" selected. Redirecting to editor...`, 'success');
                
                // Redirect to builder page
                setTimeout(() => {
                    window.location.href = `builder.html?template=${encodeURIComponent(templateName.toLowerCase())}`;
                }, 1500);
            });
        });
    }
}

/**
 * HOME PAGE FUNCTIONALITY
 */
function initHomePage() {
    console.log('Home page initialized');
    
    // CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    if (ctaButtons.length > 0) {
        ctaButtons.forEach(button => {
            button.addEventListener('mouseenter', function() {
                this.classList.add('pulse');
            });
            
            button.addEventListener('animationend', function() {
                this.classList.remove('pulse');
            });
            
            // Ensure CTA buttons navigate correctly
            button.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href && href.endsWith('.html')) {
                    e.preventDefault();
                    window.location.href = href;
                }
            });
        });
    }
    
    // Animate elements when they come into view
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    if (animatedElements.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        animatedElements.forEach(el => observer.observe(el));
    }
}

/**
 * RESUME BUILDER PAGE FUNCTIONALITY
 */
function initBuilderPage() {
    console.log('Builder page initialized');
    
    // Get template parameter from URL if any
    const urlParams = new URLSearchParams(window.location.search);
    const templateParam = urlParams.get('template');
    
    if (templateParam) {
        showNotification(`Loading "${templateParam}" template...`, 'info');
    }
    
    // Preview button
    const previewBtn = document.querySelector('.preview-btn');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            showNotification('Generating preview...', 'info');
            
            // In a real app, you would generate a preview here
            setTimeout(() => {
                showNotification('Resume preview generated!', 'success');
            }, 1500);
        });
    }
    
    // Download button
    const downloadBtn = document.querySelector('.download-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            showNotification('Preparing your resume for download...', 'info');
            
            // In a real app, you would generate a PDF here
            setTimeout(() => {
                showNotification('Resume downloaded successfully!', 'success');
            }, 2000);
        });
    }
}
/**
 * Jobs page navigation and functionality
 * This code handles the job search, filtering, and interactions
 */

 // Initialize jobs page functionality when on the jobs page
 function initJobsPage() {
    console.log('Jobs page initialized');
    
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');
    const jobCards = document.querySelectorAll('.job-card');
    
    if (searchBtn && searchInput && jobCards.length > 0) {
        searchBtn.addEventListener('click', function() {
            performJobSearch(searchInput.value, jobCards);
        });
        
        // Also search when pressing Enter in the search input
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performJobSearch(searchInput.value, jobCards);
            }
        });
    }
    
    // Filter functionality
    const filterCheckboxes = document.querySelectorAll('.filter-option input');
    if (filterCheckboxes.length > 0) {
        filterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                applyJobFilters(jobCards);
            });
        });
    }
    
    // Clear filters button
    const clearFiltersBtn = document.querySelector('.clear-filters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            resetJobFilters(filterCheckboxes, jobCards);
        });
    }
    
    // Apply button functionality
    const applyButtons = document.querySelectorAll('.apply-btn');
    if (applyButtons.length > 0) {
        applyButtons.forEach(button => {
            button.addEventListener('click', function() {
                handleJobApplication(this);
            });
        });
    }
    
    // Save job functionality
    const saveButtons = document.querySelectorAll('.save-job');
    if (saveButtons.length > 0) {
        saveButtons.forEach(button => {
            button.addEventListener('click', function() {
                toggleSaveJob(this);
            });
        });
    }
    
    // Course link functionality
    const courseLinks = document.querySelectorAll('.course-link');
    if (courseLinks.length > 0) {
        courseLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                handleCourseLink(this);
            });
        });
    }
    
    // Initialize resume data if available
    initializeResumeData();
}

// Perform job search based on search term
function performJobSearch(searchTerm, jobCards) {
    searchTerm = searchTerm.toLowerCase().trim();
    
    if (!searchTerm) {
        // If search is empty, show all jobs
        jobCards.forEach(card => {
            card.style.display = 'grid';
        });
        return;
    }
    
    // Filter jobs based on search term
    jobCards.forEach(card => {
        const jobTitle = card.querySelector('h3').textContent.toLowerCase();
        const companyName = card.querySelector('.company-name').textContent.toLowerCase();
        const jobTags = Array.from(card.querySelectorAll('.job-tag')).map(tag => tag.textContent.toLowerCase());
        
        // Check if search term is in job title, company name, or tags
        if (jobTitle.includes(searchTerm) || 
            companyName.includes(searchTerm) || 
            jobTags.some(tag => tag.includes(searchTerm))) {
            card.style.display = 'grid';
        } else {
            card.style.display = 'none';
        }
    });
}

// Apply job filters based on selected checkboxes
function applyJobFilters(jobCards) {
    // Get selected filters
    const selectedJobTypes = Array.from(document.querySelectorAll('input[name="job-type"]:checked')).map(cb => cb.value);
    const selectedExperience = Array.from(document.querySelectorAll('input[name="experience"]:checked')).map(cb => cb.value);
    const selectedMatch = Array.from(document.querySelectorAll('input[name="match"]:checked')).map(cb => cb.value);
    
    // If no filters selected, show all jobs
    if (selectedJobTypes.length === 0 && selectedExperience.length === 0 && selectedMatch.length === 0) {
        jobCards.forEach(card => {
            card.style.display = 'grid';
        });
        return;
    }
    
    // Filter jobs based on selected filters
    jobCards.forEach(card => {
        // Get job details for filtering
        const jobType = card.querySelector('.job-meta-item:nth-child(3)').textContent.toLowerCase();
        const matchPercentage = card.querySelector('.match-percentage').textContent;
        const matchValue = parseInt(matchPercentage);
        
        // Simple filtering logic
        let showCard = true;
        
        // Filter by job type
        if (selectedJobTypes.length > 0) {
            const matchesJobType = selectedJobTypes.some(type => {
                if (type === 'remote') {
                    return jobType.includes('remote');
                } else {
                    return jobType.includes(type);
                }
            });
            
            if (!matchesJobType) showCard = false;
        }
        
        // Filter by experience level
        if (selectedExperience.length > 0 && showCard) {
            // In a real app, you would have data attributes for experience level
            // This is a simplified version
            const jobTitle = card.querySelector('h3').textContent.toLowerCase();
            const matchesExperience = selectedExperience.some(level => {
                if (level === 'entry') {
                    return !jobTitle.includes('senior') && !jobTitle.includes('lead');
                } else if (level === 'mid') {
                    return !jobTitle.includes('senior') && !jobTitle.includes('junior');
                } else if (level === 'senior') {
                    return jobTitle.includes('senior') || jobTitle.includes('lead');
                }
                return false;
            });
            
            if (!matchesExperience) showCard = false;
        }
        
        // Filter by match percentage
        if (selectedMatch.length > 0 && showCard) {
            const matchesPercentage = selectedMatch.some(percentage => {
                const minPercentage = parseInt(percentage);
                return matchValue >= minPercentage;
            });
            
            if (!matchesPercentage) showCard = false;
        }
        
        // Display or hide card based on filter results
        card.style.display = showCard ? 'grid' : 'none';
    });
}

// Reset all job filters
function resetJobFilters(filterCheckboxes, jobCards) {
    filterCheckboxes.forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Show all jobs
    jobCards.forEach(card => {
        card.style.display = 'grid';
    });
}

// Handle job application button click
function handleJobApplication(button) {
    const jobTitle = button.closest('.job-card').querySelector('h3').textContent.split(' <')[0];
    const companyName = button.closest('.job-card').querySelector('.company-name').textContent;
    
    // Show application confirmation
    showNotification(`Applying for ${jobTitle} at ${companyName}`, 'success');
    
    // In a real app, this would open an application form or redirect to the job application page
}

// Toggle save job functionality
function toggleSaveJob(button) {
    // Toggle between empty and filled heart
    if (button.textContent === '♡') {
        button.textContent = '♥';
        button.style.color = '#e74c3c';
        showNotification('Job saved to your favorites!', 'success');
    } else {
        button.textContent = '♡';
        button.style.color = '#777';
        showNotification('Job removed from your favorites', 'info');
    }
}

// Handle course link click
function handleCourseLink(link) {
    const courseName = link.closest('.course-card').querySelector('h3').textContent;
    
    // Show notification
    showNotification(`Opening course: ${courseName}`, 'info');
    
    // In a real app, this would redirect to the course page
}

// Initialize resume data from localStorage if available
function initializeResumeData() {
    // Check if we have resume data in localStorage
    const resumeData = localStorage.getItem('resumeData');
    
    if (resumeData) {
        try {
            const data = JSON.parse(resumeData);
            
            // Update resume summary with actual data
            const nameElement = document.querySelector('.resume-info h3');
            const titleElement = document.querySelector('.resume-info p:first-of-type');
            const experienceElement = document.querySelector('.resume-info p:last-of-type');
            
            if (nameElement && data.name) {
                nameElement.textContent = data.name;
            }
            
            if (titleElement && data.title) {
                titleElement.textContent = data.title;
            }
            
            if (experienceElement && data.experience) {
                experienceElement.textContent = `${data.experience} years of experience`;
            }
            
            // Update skills
            if (data.skills && data.skills.length > 0) {
                const skillsList = document.querySelector('.skill-list');
                if (skillsList) {
                    skillsList.innerHTML = '';
                    
                    data.skills.forEach(skill => {
                        const skillTag = document.createElement('span');
                        skillTag.className = 'skill-tag';
                        skillTag.textContent = skill;
                        skillsList.appendChild(skillTag);
                    });
                }
            }
        } catch (error) {
            console.error('Error parsing resume data:', error);
        }
    }
}

// Show notification message
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#2ecc71' : '#3498db'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        opacity: 0;
        transform: translateY(-20px);
        transition: all 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Check if we're on the jobs page and initialize
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('jobs.html') || 
        document.querySelector('.jobs-container')) {
        initJobsPage();
    }
});

/**
 * CONTACT PAGE FUNCTIONALITY
 */
function initContactPage() {
    console.log('Contact page initialized');
    
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            let isValid = true;
            const requiredInputs = contactForm.querySelectorAll('[required]');
            
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    showInputError(input, 'This field is required');
                    isValid = false;
                }
            });
            
            const emailInput = contactForm.querySelector('input[type="email"]');
            if (emailInput && emailInput.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(emailInput.value.trim())) {
                    showInputError(emailInput, 'Please enter a valid email address');
                    isValid = false;
                }
            }
            
            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    showNotification('Your message has been sent successfully!', 'success');
                    contactForm.reset();
                    submitBtn.textContent = 'Send Message';
                    submitBtn.disabled = false;
                }, 1500);
            }
        });
    }
}

/**
 * ABOUT PAGE FUNCTIONALITY
 */
function initAboutPage() {
    console.log('About page initialized');
    
    // Team members hover effect
    const teamMembers = document.querySelectorAll('.team-member');
    if (teamMembers.length > 0) {
        teamMembers.forEach(member => {
            member.addEventListener('mouseenter', function() {
                this.classList.add('expanded');
            });
            
            member.addEventListener('mouseleave', function() {
                this.classList.remove('expanded');
            });
        });
    }
}

// Helper function to navigate to a page
function navigateTo(page) {
    window.location.href = page;
}
