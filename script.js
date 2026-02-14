// Project Data
const projects = [
    {
        title: "Sales Performance Dashboard",
        description: "Interactive Power BI dashboard analyzing regional sales trends, product performance, and profit margins to drive business growth.",
        image: "https://images.unsplash.com/photo-1551288049-bbbda536ad79?auto=format&fit=crop&q=80&w=600",
        tags: ["Power BI", "Data Modeling", "DAX"],
        github: "https://github.com/mmai57491-droid",
        demo: "#"
    },
    {
        title: "E-commerce Data Cleaning Pipeline",
        description: "Python-based automated cleaning and transformation pipeline for large-scale customer datasets using Pandas and NumPy.",
        image: "https://images.unsplash.com/photo-1558494949-ef8b56821806?auto=format&fit=crop&q=80&w=600",
        tags: ["Python", "Pandas", "ETL"],
        github: "https://github.com/mmai57491-droid",
        demo: "#"
    },
    {
        title: "Customer Segmentation Analysis",
        description: "Customer behavior analysis and segmentation using SQL and Excel to identify high-value demographics for marketing campaigns.",
        image: "https://images.unsplash.com/photo-1543286386-2e659306cd6c?auto=format&fit=crop&q=80&w=600",
        tags: ["SQL", "Excel", "Marketing Analytics"],
        github: "https://github.com/mmai57491-droid",
        demo: "#"
    }
];

// Load Projects
function loadProjects() {
    const container = document.getElementById('project-container');
    if (!container) return;

    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card glass';

        card.innerHTML = `
            <div class="project-img">
                <img src="${project.image}" alt="${project.title}">
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.github}" target="_blank"><i data-lucide="github"></i> GitHub</a>
                    <a href="${project.demo}"><i data-lucide="external-link"></i> Case Study</a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    // Re-initialize Lucide icons for injected content
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// Scroll Animations (Intersection Observer)
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal');
        observer.observe(section);
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu');
    const links = document.querySelector('.nav-links');

    if (toggle && links) {
        toggle.addEventListener('click', () => {
            links.classList.toggle('active');
            toggle.querySelector('i').setAttribute('data-lucide',
                links.classList.contains('active') ? 'x' : 'menu'
            );
            window.lucide.createIcons();
        });
    }
}

// Sticky Navbar Background
function initNavbarScroll() {
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.top = '0';
            nav.style.left = '0';
            nav.style.right = '0';
            nav.style.borderRadius = '0';
            nav.style.borderTop = 'none';
            nav.style.borderLeft = 'none';
            nav.style.borderRight = 'none';
        } else {
            nav.style.top = '1rem';
            nav.style.left = '2rem';
            nav.style.right = '2rem';
            nav.style.borderRadius = '1rem';
            nav.style.border = '1px solid var(--surface-border)';
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    initMobileMenu();
    initNavbarScroll();
    initScrollAnimations();
});
