import './bootstrap';
import '../css/app.css';

type Service = {
    title: string;
    body: string;
};

type ProjectImage = {
    src: string;
    label: string;
};

const assetBase = 'https://www.deltaconph.com/storage/329/9f17dd79-c087-47c3-850d-e552f244608d';

const navItems = [
    'Home',
    'Our DESIGN',
    'General Building & Engineering Projects',
    'WATERPROOFING SERVICES',
    'DELTA DNC INC',
    'Contact',
    'COMPANY PROFILE',
    'Join Our Team',
    'FAQs',
];

const services: Service[] = [
    {
        title: 'Architectural and Engineering Design Services',
        body: "Architects and engineers combine creativity, technical expertise, and industry knowledge to deliver functional designs tailored to each client's requirements.",
    },
    {
        title: 'Construction Project Management',
        body: 'Comprehensive management keeps projects organized, budget-aware, and aligned with strict timelines from planning through turnover.',
    },
    {
        title: 'General Construction',
        body: 'From ground-up construction to renovations and fit-outs, skilled builders bring the same attention to detail to every project scale.',
    },
    {
        title: 'Specialized Services',
        body: 'Waterproofing, HVAC installations, and solar power systems add durable, efficient solutions for commercial and residential clients.',
    },
    {
        title: 'Real Estate Development Consultancy',
        body: 'Experienced consultants provide guidance for development decisions, feasibility, project direction, and long-term value creation.',
    },
];

const values = ['Excellence', 'Innovation', 'Client-Centric Approach', 'Sustainability', 'Teamwork and Collaboration', 'Integrity and Ethics'];

const galleryImages: ProjectImage[] = [
    { src: `${assetBase}/slide1_orig.jpg?w=1080`, label: 'Modern house design render' },
    { src: `${assetBase}/slide3_orig.jpg?w=1080`, label: 'Interior fit-out design' },
    { src: `${assetBase}/slide4_orig.jpg?w=1080`, label: 'Residential exterior concept' },
    { src: `${assetBase}/slide5_orig.jpg?w=1080`, label: 'Vacation home design' },
    { src: `${assetBase}/slide16_orig.jpg?w=1080`, label: 'Pocket development presentation' },
    { src: `${assetBase}/img-0131_orig.jpg?w=1080`, label: 'Completed interior workspace' },
];

const profileImages: ProjectImage[] = [
    { src: `${assetBase}/2b6095f4-2b7e-4602-b043-59c8cf3b4ba6.jpeg?w=800`, label: 'Company principal portrait' },
    { src: `${assetBase}/2eb11c0a-ab26-4b43-bafc-594033f4f7f9.jpeg?w=800`, label: 'Construction leadership event' },
    { src: `${assetBase}/c205e91b-c260-4dd6-8fea-40f3a86d571a.jpeg?w=800`, label: 'Professional construction gathering' },
];

const featuredProjects: ProjectImage[] = [
    { src: `${assetBase}/wintercity.jpg?w=800`, label: 'Wintercity project' },
    { src: `${assetBase}/img-8788.jpg?w=800`, label: 'Site development view' },
    { src: `${assetBase}/dji-0920.jpg?w=800`, label: 'Aerial construction progress' },
    { src: `${assetBase}/dji-0028.jpg?w=800`, label: 'Completed site aerial' },
];

const projectGrid: ProjectImage[] = [
    { src: `${assetBase}/viber-image-2022-04-07-21-08-04-616.jpg?w=800`, label: 'Project image one' },
    { src: `${assetBase}/viber-image-2022-04-07-21-08-04-812.jpg?w=800`, label: 'Project image two' },
    { src: `${assetBase}/viber-image-2022-04-07-21-08-04-934.jpg?w=800`, label: 'Project image three' },
    { src: `${assetBase}/viber-image-2022-04-07-21-08-05-000.jpg?w=800`, label: 'Project image four' },
    { src: `${assetBase}/viber-image-2022-04-07-21-08-05-065.jpg?w=800`, label: 'Project image five' },
    { src: `${assetBase}/viber-image-2022-04-07-21-08-05-135.jpg?w=800`, label: 'Project image six' },
    { src: `${assetBase}/viber-image-2022-04-07-21-08-05-203.jpg?w=800`, label: 'Project image seven' },
    { src: `${assetBase}/viber-image-2022-04-07-21-08-05-293.jpg?w=800`, label: 'Project image eight' },
];

const renderNav = () => navItems.map((item) => `<a href="#${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}">${item}</a>`).join('');

const renderServices = () => services.map((service) => `
    <article class="service-card">
        <span>${service.title.slice(0, 2).toUpperCase()}</span>
        <h3>${service.title}</h3>
        <p>${service.body}</p>
    </article>
`).join('');

const renderImages = (images: ProjectImage[], className: string) => images.map((image) => `
    <figure class="${className}">
        <img src="${image.src}" alt="${image.label}" loading="lazy">
    </figure>
`).join('');

const app = document.querySelector<HTMLDivElement>('#delta-app');

if (app) {
    app.innerHTML = `
        <header class="site-header">
            <a class="brand" href="#home" aria-label="Delta DNC Inc home">
                <img src="${assetBase}/img-5208.png" alt="Delta DNC Inc logo">
            </a>
            <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false">
                <span></span><span></span>
            </button>
            <nav class="main-nav" aria-label="Main navigation">${renderNav()}</nav>
        </header>

        <main id="home">
            <section class="hero" style="background-image:url('${assetBase}/1387875213.png')">
                <div class="hero-content">
                    <p>Design consultancy and general construction</p>
                    <h1>DELTA DNC INC</h1>
                    <span>Your trusted construction partner in the Philippines</span>
                </div>
            </section>

            <section class="section intro-section">
                <div class="section-heading">
                    <p>About us</p>
                    <h2>Comprehensive construction solutions from design to delivery.</h2>
                </div>
                <div class="copy-stack">
                    <p>Welcome to <strong>DELTA DNC INC. (DDI)</strong>, a company providing construction solutions and consultancy services. With a foundation as a fit-out contractor, DDI has expanded into architectural and engineering design, construction project management, general construction, waterproofing, HVAC, solar power systems, and real estate development consultancy.</p>
                    <p>DDI serves commercial, residential, industrial, and institutional projects with a customer-centered approach, experienced professionals, and a focus on quality craftsmanship, innovation, and efficient execution.</p>
                </div>
                <div class="service-grid">${renderServices()}</div>
            </section>

            <section class="section values-section">
                <div class="section-heading">
                    <p>Mission, Vision, and Core Values</p>
                    <h2>Technology-advanced design and construction with durable standards.</h2>
                </div>
                <div class="mission-grid">
                    <article>
                        <h3>Vision</h3>
                        <p>To be a respected, technology-advanced leader in the construction industry, setting standards for excellence, innovation, and sustainability.</p>
                    </article>
                    <article>
                        <h3>Mission</h3>
                        <p>To deliver excellent value, innovative solutions, and advanced construction methods that surpass client requirements.</p>
                    </article>
                </div>
                <div class="value-list">${values.map((value) => `<span>${value}</span>`).join('')}</div>
            </section>

            <section class="image-strip">${renderImages(galleryImages, 'strip-image')}</section>

            <section class="section specialty-section">
                <div>
                    <p class="eyebrow">Specializing in vacation houses & pocket development</p>
                    <h2>Mid to high-end residential work with a focus on livable design.</h2>
                </div>
                <p>DELTA DNC INC. specializes in vacation houses and pocket developments while also catering to mid to high-end projects.</p>
            </section>

            <section class="section ceo-section">
                <div class="ceo-copy">
                    <p class="eyebrow">OUR "C.E.O"</p>
                    <h2>Engr. Clark B. Ferrer, CIPM, CrtPRM, EDPM</h2>
                    <p>Known as "Mr. Contractor", Engr. Ferrer is a licensed Mechanical Engineer and Mapua University graduate serving as President and CEO of DELTA DNC INC., a design consultancy and general construction firm.</p>
                    <p>His work spans ethical construction advocacy, professional education, AEC industry initiatives, and construction technology ventures.</p>
                </div>
                <div class="profile-grid">${renderImages(profileImages, 'profile-image')}</div>
            </section>

            <section class="section featured-section">
                <div class="section-heading">
                    <p>Featured Project</p>
                    <h2>Recent construction and development work.</h2>
                </div>
                <div class="project-grid">${renderImages(projectGrid, 'project-tile')}</div>
                <div class="carousel" aria-label="Featured project carousel">
                    <button class="carousel-control prev" type="button" aria-label="Previous project">&lsaquo;</button>
                    <img class="carousel-image" src="${featuredProjects[0].src}" alt="${featuredProjects[0].label}">
                    <button class="carousel-control next" type="button" aria-label="Next project">&rsaquo;</button>
                </div>
                <div class="thumb-row">
                    ${featuredProjects.map((project, index) => `<button class="thumb ${index === 0 ? 'active' : ''}" type="button" data-index="${index}" aria-label="Show ${project.label}"><img src="${project.src}" alt=""></button>`).join('')}
                </div>
            </section>

            <section class="section pcab-section">
                <div class="section-heading">
                    <p>PCAB License</p>
                    <h2>DELTA DNC INC. is a Philippine Contractors Accreditation Board license holder.</h2>
                </div>
                <p>R.A. 4566 as amended by P.D. No. 1746 provides that no contractor, subcontractor, or specialty contractor shall engage in the business of contracting without first securing a PCAB license. The law promotes public safety, reliable construction practice, and the orderly growth of the contracting sector.</p>
                <img src="${assetBase}/screenshot-2023-07-31-at-4-01-03-pm_orig.png?w=1080" alt="Delta DNC company profile screenshot" loading="lazy">
                <a class="profile-link" href="https://drive.google.com/drive/folders/1pk0PHE6Lwud476gCgMQm26usVBtCGAJt?usp=share_link">click here to GET a copy of the company profile</a>
            </section>

            <section class="testimonial" style="background-image:url('${assetBase}/138618861.jpg')">
                <blockquote>DDI, provide us with an affordable and elegant solution for designing our workspace.</blockquote>
                <p>TSM SHIPPING (PHILS.)</p>
            </section>
        </main>

        <footer class="site-footer">
            <nav aria-label="Footer navigation">
                <a href="#home">HOME</a>
                <a href="#our-design">PORTFOLIO</a>
                <a href="#delta-dnc-inc">OUR TEAM</a>
                <a href="#contact">CONTACT</a>
            </nav>
        </footer>
    `;

    const toggle = app.querySelector<HTMLButtonElement>('.menu-toggle');
    const nav = app.querySelector<HTMLElement>('.main-nav');
    toggle?.addEventListener('click', () => {
        const isOpen = app.classList.toggle('nav-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        nav?.setAttribute('data-open', String(isOpen));
    });

    let activeProject = 0;
    const carouselImage = app.querySelector<HTMLImageElement>('.carousel-image');
    const thumbs = Array.from(app.querySelectorAll<HTMLButtonElement>('.thumb'));

    const showProject = (index: number) => {
        activeProject = (index + featuredProjects.length) % featuredProjects.length;
        const project = featuredProjects[activeProject];
        if (carouselImage) {
            carouselImage.src = project.src;
            carouselImage.alt = project.label;
        }
        thumbs.forEach((thumb, thumbIndex) => thumb.classList.toggle('active', thumbIndex === activeProject));
    };

    app.querySelector<HTMLButtonElement>('.prev')?.addEventListener('click', () => showProject(activeProject - 1));
    app.querySelector<HTMLButtonElement>('.next')?.addEventListener('click', () => showProject(activeProject + 1));
    thumbs.forEach((thumb) => thumb.addEventListener('click', () => showProject(Number(thumb.dataset.index))));
}
