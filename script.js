document.addEventListener('DOMContentLoaded', () => {
    
    const navLinks = document.querySelectorAll('.nav-link-custom');
    const brandLink = document.querySelector('.navbar-brand[data-page="home"]');
    const allLinks = [brandLink, ...navLinks];
    const collapseElement = document.getElementById('navbarNav');
    const bsCollapse = new bootstrap.Collapse(collapseElement, { toggle: false });

   
    const showPage = (pageId, pushToHistory = true) => {
        
        
     
        document.querySelectorAll('.page-section').forEach(section => {
            section.classList.remove('active');
        });

        
        const targetSection = document.getElementById(pageId + '-page');
        if (targetSection) {
            targetSection.classList.add('active');
        }

        
        allLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageId) {
                link.classList.add('active');
            }
        });

        
        if (pushToHistory) {
            const newUrl = pageId === 'home' ? window.location.pathname : `#${pageId}`;
            window.history.pushState({ pageId: pageId }, '', newUrl);
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    allLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const pageId = link.dataset.page;
            
            showPage(pageId, true);

            if (window.innerWidth < 992) {
                bsCollapse.hide();
            }
        });
    });

    window.addEventListener('popstate', (e) => {
        const hash = window.location.hash.substring(1); 
        const pageId = hash || 'home'; 

        showPage(pageId, false); 
    });


    const contactForm = document.getElementById('contactForm');
    const contactMessage = document.getElementById('contactMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            
            contactForm.reset(); 
            contactMessage.classList.remove('d-none'); 
            
           
            setTimeout(() => {
                contactMessage.classList.add('d-none');
            }, 5000); 
        });
    }

    const initialHash = window.location.hash.substring(1) || 'home';
    showPage(initialHash, false);
});
