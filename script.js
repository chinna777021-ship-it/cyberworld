// ============================================
// SAMPLE DATA
// ============================================

const coursesData = [
    {
        id: 1,
        title: "Web Development Masterclass",
        category: "tech",
        description: "Learn HTML, CSS, JavaScript, React, and Node.js from scratch to advanced level.",
        price: "$49.99",
        instructor: "John Smith",
        rating: 4.9,
        reviews: 2543,
        students: 15000,
        image: "💻"
    },
    {
        id: 2,
        title: "Data Science & Machine Learning",
        category: "data",
        description: "Master Python, Pandas, Scikit-learn, and TensorFlow for real-world ML projects.",
        price: "$59.99",
        instructor: "Dr. Sarah Chen",
        rating: 4.8,
        reviews: 1987,
        students: 12000,
        image: "📊"
    },
    {
        id: 3,
        title: "Digital Marketing Strategy 2026",
        category: "business",
        description: "Complete guide to SEO, SEM, social media marketing, and analytics.",
        price: "$39.99",
        instructor: "Marcus Johnson",
        rating: 4.7,
        reviews: 1654,
        students: 8500,
        image: "📱"
    },
    {
        id: 4,
        title: "UI/UX Design Fundamentals",
        category: "creative",
        description: "Design beautiful, user-friendly interfaces using Figma and design principles.",
        price: "$44.99",
        instructor: "Emma Williams",
        rating: 4.9,
        reviews: 1876,
        students: 10200,
        image: "🎨"
    },
    {
        id: 5,
        title: "Python for Beginners",
        category: "tech",
        description: "Start your programming journey with Python. No experience needed!",
        price: "$29.99",
        instructor: "Alex Kumar",
        rating: 4.8,
        reviews: 3421,
        students: 20000,
        image: "🐍"
    },
    {
        id: 6,
        title: "Business Analytics Essentials",
        category: "business",
        description: "Learn to analyze data and make data-driven business decisions.",
        price: "$54.99",
        instructor: "Lisa Anderson",
        rating: 4.7,
        reviews: 987,
        students: 6500,
        image: "📈"
    },
    {
        id: 7,
        title: "Cloud Computing with AWS",
        category: "tech",
        description: "Master AWS services, cloud architecture, and deploy scalable applications.",
        price: "$64.99",
        instructor: "David Brown",
        rating: 4.8,
        reviews: 1203,
        students: 7800,
        image: "☁️"
    },
    {
        id: 8,
        title: "Creative Writing Masterclass",
        category: "creative",
        description: "Develop your writing skills and create compelling narratives.",
        price: "$34.99",
        instructor: "Jennifer Lee",
        rating: 4.9,
        reviews: 876,
        students: 5600,
        image: "📝"
    }
];

const resourcesData = [
    {
        id: 1,
        title: "Web Development Cheat Sheet",
        type: "guides",
        description: "Quick reference guide for HTML, CSS, and JavaScript syntax.",
        price: "$9.99",
        downloads: 5200,
        rating: 4.8,
        image: "📋"
    },
    {
        id: 2,
        title: "SEO Optimization Guide 2026",
        type: "guides",
        description: "Complete SEO strategy guide with latest best practices.",
        price: "$14.99",
        downloads: 3400,
        rating: 4.7,
        image: "🔍"
    },
    {
        id: 3,
        title: "Business Plan Template",
        type: "templates",
        description: "Professional business plan template for startups.",
        price: "$19.99",
        downloads: 2100,
        rating: 4.9,
        image: "📑"
    },
    {
        id: 4,
        title: "Python Code Snippets Library",
        type: "tools",
        description: "1000+ reusable Python code snippets for common tasks.",
        price: "$24.99",
        downloads: 4500,
        rating: 4.8,
        image: "💾"
    },
    {
        id: 5,
        title: "Advanced JavaScript Patterns eBook",
        type: "ebooks",
        description: "Master advanced JavaScript design patterns and techniques.",
        price: "$29.99",
        downloads: 3800,
        rating: 4.9,
        image: "📚"
    },
    {
        id: 6,
        title: "UI Design System Template",
        type: "templates",
        description: "Complete design system template for modern web apps.",
        price: "$34.99",
        downloads: 1900,
        rating: 4.8,
        image: "🎭"
    },
    {
        id: 7,
        title: "Data Science Playbook",
        type: "ebooks",
        description: "Step-by-step guide to implementing ML projects.",
        price: "$34.99",
        downloads: 2800,
        rating: 4.7,
        image: "📖"
    },
    {
        id: 8,
        title: "Marketing Analytics Toolkit",
        type: "tools",
        description: "Spreadsheet templates and tools for marketing analytics.",
        price: "$19.99",
        downloads: 2200,
        rating: 4.8,
        image: "🛠️"
    }
];

// ============================================
// COURSE RENDERING
// ============================================

function renderCourses(filter = 'all') {
    const coursesGrid = document.getElementById('coursesGrid');
    coursesGrid.innerHTML = '';

    const filtered = filter === 'all' ? coursesData : coursesData.filter(c => c.category === filter);

    filtered.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <div class="course-image">${course.image}</div>
            <div class="course-content">
                <span class="course-category">${course.category.toUpperCase()}</span>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <span>👤 ${course.students.toLocaleString()} students</span>
                    <span>⭐ ${course.rating}</span>
                </div>
                <div class="course-footer">
                    <div class="course-rating">
                        <span>${course.rating}★</span>
                        <span>(${course.reviews} reviews)</span>
                    </div>
                    <span class="course-price">${course.price}</span>
                </div>
                <button class="course-action" onclick="enrollCourse('${course.title}')">Enroll Now</button>
            </div>
        `;
        coursesGrid.appendChild(courseCard);
    });
}

function filterCourses(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach((btn, index) => {
        if ((index === 0 && category === 'all') || btn.textContent.toLowerCase().includes(category.toLowerCase())) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    renderCourses(category);
}

// ============================================
// RESOURCES RENDERING
// ============================================

function renderResources(filter = 'all') {
    const resourcesGrid = document.getElementById('resourcesGrid');
    resourcesGrid.innerHTML = '';

    const filtered = filter === 'all' ? resourcesData : resourcesData.filter(r => r.type === filter);

    filtered.forEach(resource => {
        const resourceCard = document.createElement('div');
        resourceCard.className = 'resource-card';
        resourceCard.innerHTML = `
            <div class="resource-image">${resource.image}</div>
            <div class="resource-content">
                <span class="resource-type">${resource.type.toUpperCase()}</span>
                <h3 class="resource-title">${resource.title}</h3>
                <p class="resource-description">${resource.description}</p>
                <div class="resource-meta">
                    <span>📥 ${resource.downloads} downloads</span>
                    <span>⭐ ${resource.rating}</span>
                </div>
                <div class="resource-footer">
                    <div class="resource-rating">
                        <span>${resource.rating}★</span>
                    </div>
                    <span class="resource-price">${resource.price}</span>
                </div>
                <button class="resource-action" onclick="downloadResource('${resource.title}')">Download Now</button>
            </div>
        `;
        resourcesGrid.appendChild(resourceCard);
    });
}

function filterResources(type) {
    // Update active button
    const resourceSection = document.querySelector('.resources-section');
    resourceSection.querySelectorAll('.filter-btn').forEach((btn, index) => {
        if ((index === 0 && type === 'all') || btn.textContent.toLowerCase().includes(type.toLowerCase())) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    renderResources(type);
}

// ============================================
// AUTHENTICATION
// ============================================

function openAuthModal(mode) {
    const modal = document.getElementById('authModal');
    const container = document.getElementById('authFormContainer');

    if (mode === 'login') {
        container.innerHTML = `
            <form class="auth-form" onsubmit="handleLogin(event)">
                <h2>Welcome Back</h2>
                <p style="color: var(--text-secondary); text-align: center; margin-bottom: 1rem;">Sign in to access your courses and resources</p>
                <button type="button" class="btn-google" onclick="handleGoogleLogin()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Sign In with Google
                </button>
                <div class="divider">Or continue with email</div>
                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" required placeholder="you@example.com">
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" required placeholder="••••••••">
                </div>
                <button type="submit" class="form-submit">Sign In</button>
                <div class="form-toggle">
                    Don't have an account? <a onclick="switchAuthMode('signup')">Sign Up</a>
                </div>
            </form>
        `;
    } else {
        container.innerHTML = `
            <form class="auth-form" onsubmit="handleSignup(event)">
                <h2>Join AcademiHub</h2>
                <p style="color: var(--text-secondary); text-align: center; margin-bottom: 1rem;">Start your learning journey today</p>
                <button type="button" class="btn-google" onclick="handleGoogleSignup()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Sign Up with Google
                </button>
                <div class="divider">Or sign up with email</div>
                <div class="form-group">
                    <label for="name">Full Name</label>
                    <input type="text" id="name" required placeholder="John Doe">
                </div>
                <div class="form-group">
                    <label for="signup-email">Email Address</label>
                    <input type="email" id="signup-email" required placeholder="you@example.com">
                </div>
                <div class="form-group">
                    <label for="signup-password">Password</label>
                    <input type="password" id="signup-password" required placeholder="••••••••">
                </div>
                <div class="form-group">
                    <label for="confirm-password">Confirm Password</label>
                    <input type="password" id="confirm-password" required placeholder="••••••••">
                </div>
                <button type="submit" class="form-submit">Create Account</button>
                <div class="form-toggle">
                    Already have an account? <a onclick="switchAuthMode('login')">Sign In</a>
                </div>
            </form>
        `;
    }

    modal.classList.add('active');
}

function switchAuthMode(mode) {
    openAuthModal(mode);
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    modal.classList.remove('active');
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    alert(`Welcome back! You've successfully signed in with ${email}.\n\nYou can now enroll in courses and download resources.`);
    closeAuthModal();
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('signup-email').value;
    alert(`Welcome, ${name}!\n\nYour account has been created successfully. Check your email (${email}) for a confirmation link.\n\nExplore courses and resources to start your learning journey!`);
    closeAuthModal();
}

function handleGoogleLogin() {
    alert(`🔐 Google Sign In\n\nYou'll be redirected to Google to securely sign in with your Google account.\n\nAfter authentication, you'll be able to access all courses and resources.`);
    // In production, integrate with Google Sign-In API
    // window.location.href = 'https://accounts.google.com/o/oauth2/v2/auth?...';
    closeAuthModal();
}

function handleGoogleSignup() {
    alert(`🔐 Google Sign Up\n\nYou'll be redirected to Google to create an account using your Google credentials.\n\nThis is the fastest way to get started with AcademiHub!`);
    // In production, integrate with Google Sign-In API
    // window.location.href = 'https://accounts.google.com/o/oauth2/v2/auth?...';
    closeAuthModal();
}

// ============================================
// USER ACTIONS
// ============================================

function enrollCourse(courseName) {
    alert(`🎉 Great choice!\n\nYou've enrolled in "${courseName}"\n\nYou now have lifetime access to:\n✓ All video lectures\n✓ Downloadable resources\n✓ Quizzes and assignments\n✓ Certificate upon completion\n\nCheck your dashboard to get started!`);
}

function downloadResource(resourceName) {
    alert(`📥 Download Started!\n\n"${resourceName}" is being downloaded.\n\nYou can find it in your Downloads folder.\n\nTip: Access all your resources anytime from your dashboard.`);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function scrollTo(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Close modal when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('authModal');
    
    window.onclick = function(event) {
        if (event.target === modal) {
            closeAuthModal();
        }
    };

    // Initial renders
    renderCourses();
    renderResources();

    // Add active state to first filter buttons on page load
    setTimeout(() => {
        const firstFilterBtn = document.querySelector('.courses-section .filter-btn');
        const firstResourceFilterBtn = document.querySelector('.resources-section .filter-btn');
        if (firstFilterBtn) firstFilterBtn.classList.add('active');
        if (firstResourceFilterBtn) firstResourceFilterBtn.classList.add('active');
    }, 100);
});

// Smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#home' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Search functionality
const searchBox = document.querySelector('.search-box');
if (searchBox) {
    searchBox.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value;
            alert(`Searching for: "${query}"\n\nThis would filter courses and resources matching your search term.`);
            this.value = '';
        }
    });
}

// Active navbar state on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
});
