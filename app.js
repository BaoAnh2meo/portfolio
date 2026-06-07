/* ═══════════════════════════════════════════════════════════════
   Walvox Studio — Portfolio App
   Stack: Vanilla JS · ES2020 · No dependencies
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────────────────────────
   DATA — Cập nhật thông tin thực của từng thành viên tại đây
   ────────────────────────────────────────────────────────────── */

const TEAM = [
  {
    id: 1,
    name: 'Nguyễn Chí Thanh',
    role: 'UI/UX Designer',
   avatar: './images/thanh.jpg',
    bio: 'Đam mê tạo ra trải nghiệm người dùng trực quan và đẹp mắt. Có 2 năm kinh nghiệm làm việc với Figma và Design Systems, chuyên về sản phẩm Mobile và Web App.',
    skills: ['Figma', 'Prototyping', 'Design System', 'User Research', 'Wireframing', 'Usability Test'],
    edu: 'Marketing và Truyền thông · Trường Quản trị và Kinh Doanh · Năm 3',
    projectCount: 5,
    portfolio: '#',
    email: 'mailto:thanh@creativenine.vn',
  },
  {
    id: 2,
    name: 'Ngô Quý Khoa',
    role: 'Frontend Developer',
    avatar: './images/khoa.jpg',
    bio: 'Chuyên xây dựng giao diện web hiện đại, hiệu năng cao với React và TypeScript. Quan tâm đến Web Accessibility và Core Web Vitals.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Git', 'Jest'],
    edu: 'Quản trị Doanh nghiệp và Công Nghệ · Trường Quản trị và Kinh doanh · Năm 4',
    projectCount: 7,
    portfolio: '#',
    email: 'mailto:khoa@creativenine.vn',
  },
  {
    id: 3,
    name: 'Mông Thu Hà',
    role: 'Graphic Designer',
   avatar: './images/ha.jpg',
    bio: 'Thiết kế thương hiệu, poster và ấn phẩm truyền thông. Phong cách: bold, minimal và đầy sắc màu. Có kinh nghiệm làm việc với agency địa phương.',
    skills: ['Illustrator', 'Photoshop', 'InDesign', 'Brand Identity', 'Typography', 'Print Design'],
    edu: 'Marketing và Truyền thông · Trường Quản trị và Kinh doanh · Năm 3',
    projectCount: 8,
    portfolio: '#',
    email: 'mailto:ha@creativenine.vn',
  },
  {
    id: 4,
    name: 'Nguyễn Đỗ Hoàng Nhật',
    role: 'Backend Developer',
   avatar: './images/nhat.jpg',
    bio: 'Xây dựng API và hệ thống server-side ổn định, có khả năng mở rộng. Kinh nghiệm với Node.js, Python, và thiết kế cơ sở dữ liệu quan hệ.',
    skills: ['Node.js', 'Python', 'PostgreSQL', 'REST API', 'Docker', 'Redis'],
    edu: 'Quản trị Doanh nghiệp và Công nghệ · Trường Quản trị và Kinh doanh · Năm 4',
    projectCount: 4,
    portfolio: '#',
    email: 'mailto:nhat@creativenine.vn',
  },
  {
    id: 5,
    name: 'Hoàng Thị Minh Uyên',
    role: 'Content Creator',
   avatar: './images/uyen1.jpg',
    bio: 'Viết nội dung sáng tạo cho thương hiệu và mạng xã hội. Chuyên về storytelling, copywriting tiếng Việt và SEO content marketing.',
    skills: ['Copywriting', 'SEO', 'Content Strategy', 'Social Media', 'Blogging', 'Email Marketing'],
    edu: 'Marketing và Truyền thông · Trường Quản trị và Kinh doanh · Năm 3',
    projectCount: 6,
    portfolio: '#',
    email: 'mailto:uyen1@creativenine.vn',
  },
  {
    id: 6,
    name: 'Nguyễn Trần Bảo Anh',
    role: 'Motion Designer',
   avatar: './images/banh.jpg',
    bio: 'Chuyên tạo animation và video motion graphics cho thương hiệu. Làm việc với After Effects và Premiere Pro, đặc biệt mạnh về explainer video.',
    skills: ['After Effects', 'Premiere Pro', 'Motion Graphics', 'Lottie', 'DaVinci Resolve', 'Cinema 4D'],
    edu: 'Marketing và Truyền thông · Trường Quản trị và Kinh Doanh · Năm 3',
    projectCount: 5,
    portfolio: '#',
    email: 'mailto:banh@creativenine.vn',
  },
  {
    id: 7,
    name: 'Nguyễn Phương Uyên',
    role: 'Social Media Manager',
   avatar: './images/uyen2.jpg',
    bio: 'Quản lý các kênh mạng xã hội và xây dựng cộng đồng online. Kinh nghiệm chạy và tối ưu quảng cáo Facebook Ads & TikTok Ads với ROAS tốt.',
    skills: ['Facebook Ads', 'TikTok Marketing', 'Instagram', 'Community Management', 'Analytics', 'A/B Testing'],
    edu: 'Marketing và Truyền thông · Trường Quản trị và Kinh doanh · Năm 3',
    projectCount: 7,
    portfolio: '#',
    email: 'mailto:uyen2@creativenine.vn',
  },
  {
    id: 8,
    name: 'Nguyễn Vũ Hải Yến',
    role: 'Photographer & Video Editor',
   avatar: './images/yen.jpg',
    bio: 'Quay phim, chụp ảnh và dựng video chuyên nghiệp. Mang câu chuyện của thương hiệu đến với khán giả qua ngôn ngữ hình ảnh sống động.',
    skills: ['Lightroom', 'Premiere Pro', 'DaVinci Resolve', 'Photography', 'Color Grading', 'Drone Filming'],
    edu: 'Marketing và Truyền thông · Trường Quản trị và Kinh doanh · Năm 3',
    projectCount: 6,
    portfolio: '#',
    email: 'mailto:yen@creativenine.vn',
  },
  {
    id: 9,
    name: 'Nguyễn Hải Hà',
    role: 'Project Manager',
  avatar: './images/ha1.jpg',
    bio: 'Điều phối nhóm, quản lý tiến độ và kết nối các thành viên. Áp dụng Agile/Scrum để đảm bảo dự án đúng deadline và trong ngân sách.',
    skills: ['Agile/Scrum', 'Notion', 'Trello', 'Risk Management', 'Stakeholder Comms', 'OKRs'],
    edu: 'Quản trị Doanh nghiệp và Công nghệ · Trường Quản trị và Kinh doanh · Năm 3',
    projectCount: 9,
    portfolio: '#',
    email: 'mailto:ha1@creativenine.vn',
  },
  // ── Thành viên thứ 10 — điền thông tin của bạn vào đây ──
  {
    id: 10,
    name: 'Nguyễn Hồng Vượng',
    role: 'Coder',
  avatar: './images/vuong.jpg',
    bio: 'Người thiết kế, viết và tối ưu mã nguồn để xây dựng các phần mềm, ứng dụng hoặc hệ thống công nghệ.',
    skills: ['Problem solving', 'Python', 'Brainstorming'],
    edu: 'Quản trị Doanh nghiệp và Công nghiệp · Trường Quản trị và Kinh doanh · Năm 3]',
    projectCount: 7,
    portfolio: '#',
    email: 'mailto:vuong@creativenine.vn',
  },
];

const PROJECTS = [
  {
    title: 'Rebrand Cà Phê Việt',
    desc: 'Thiết kế lại toàn bộ nhận diện thương hiệu (logo, màu sắc, bao bì, signage) cho chuỗi cà phê địa phương 15 chi nhánh.',
    tags: [{ label: 'Branding', amber: false }, { label: 'Thiết kế', amber: true }],
    image: './images/rebranding.png',
    gradient: 'linear-gradient(135deg, #1E3A5F 0%, #2e6bbd 100%)',
    ratio: 'portrait',
  },
  {
    title: 'Chiến dịch Mùa Hè Xanh',
    desc: 'Kế hoạch truyền thông toàn kênh cho chiến dịch môi trường cộng đồng — đạt 200k reach trong 2 tuần.',
    tags: [{ label: 'Truyền thông', amber: true }, { label: 'Social', amber: false }],
    image: './images/xanh.png',
    gradient: 'linear-gradient(135deg, #2D6A4F 0%, #52B788 100%)',
    ratio: 'landscape',
  },
  {
    title: 'Video Thương Hiệu TechStart',
    desc: 'Sản xuất video giới thiệu 90 giây cho startup công nghệ. Kết quả: 50k lượt xem organic trong tháng đầu.',
    tags: [{ label: 'Video', amber: true }, { label: 'Motion', amber: false }],
    image: './images/tech.png',
    gradient: 'linear-gradient(135deg, #B45309 0%, #F59E0B 100%)',
    ratio: 'portrait',
  },
  {
    title: 'Website Studio Nhiếp ảnh',
    desc: 'Thiết kế và phát triển website portfolio cho studio ảnh chuyên nghiệp với CMS tự quản lý.',
    tags: [{ label: 'Thiết kế', amber: false }, { label: 'Công nghệ', amber: true }],
    image: './images/studio.png',
    gradient: 'linear-gradient(135deg, #374151 0%, #6B7280 100%)',
    ratio: 'landscape',
  },
  {
    title: 'Chiến lược Social Media Q4',
    desc: 'Lập kế hoạch và thực thi toàn bộ nội dung mạng xã hội Q4 cho 3 thương hiệu địa phương.',
    tags: [{ label: 'Truyền thông', amber: false }, { label: 'Content', amber: true }],
    image: './images/q4.png',
    gradient: 'linear-gradient(135deg, #065F46 0%, #10B981 100%)',
    ratio: 'landscape',
  },
  {
    title: 'Landing Page Tech Summit 2024',
    desc: 'Landing page tối ưu conversion cho sự kiện công nghệ 500 người — đạt 68% conversion rate đăng ký.',
    tags: [{ label: 'UI/UX', amber: true }, { label: 'Frontend', amber: false }],
    image: './images/landing.png',
    gradient: 'linear-gradient(135deg, #1E3A5F 0%, #0EA5E9 100%)',
    ratio: 'portrait',
  },
];


/* ──────────────────────────────────────────────────────────────
   RENDER — Team Cards
   ────────────────────────────────────────────────────────────── */

function renderTeamCards() {
  const grid = document.getElementById('team-grid');
  if (!grid) return;

  grid.innerHTML = TEAM.map((member, i) => `
    <div
      class="team-card reveal sd-${i + 1}"
      data-member-id="${member.id}"
      role="button"
      tabindex="0"
      aria-label="Xem CV của ${member.name}"
    >
      <img src="${member.avatar}" alt="${member.name}" class="w-20 h-20 rounded-full mx-auto object-cover border-2 border-gray-200 mb-4">
      <h3 class="font-heading font-semibold text-lg text-navy mb-1">${member.name}</h3>
      <p class="text-amber-500 text-sm font-medium mb-4">${member.role}</p>
      <div class="flex flex-wrap justify-center gap-1 mb-4">
        ${member.skills.slice(0, 3).map(s => `<span class="tag">${s}</span>`).join('')}
      </div>
      <p class="text-xs text-gray-400 flex items-center justify-center gap-1.5">
        <i class="fa-solid fa-id-card"></i>
        Xem CV đầy đủ
      </p>
    </div>
  `).join('');
}


/* ──────────────────────────────────────────────────────────────
   RENDER — Masonry Projects
   ────────────────────────────────────────────────────────────── */

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const staggerClass = (i) => `sd-${(i % 3) + 1}`;

  grid.innerHTML = PROJECTS.map((p, i) => `
    <div class="masonry-card reveal ${staggerClass(i)}">
      <div class="overflow-hidden rounded-t-xl h-52">
        <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover scale-[1.15] origin-top-left">
      </div>
      <div class="card-body">
        <h3 class="font-heading font-semibold text-base text-navy mb-2">${p.title}</h3>
        <p class="text-gray-500 text-sm leading-relaxed mb-3">${p.desc}</p>
        <div class="flex flex-wrap gap-1">
          ${p.tags.map(t => `<span class="tag ${t.amber ? 'tag-amber' : ''}">${t.label}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}


/* ──────────────────────────────────────────────────────────────
   STICKY HEADER — adds shadow class on scroll
   ────────────────────────────────────────────────────────────── */

function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        header.classList.toggle('scrolled', window.scrollY > 12);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}


/* ──────────────────────────────────────────────────────────────
   HAMBURGER MENU
   ────────────────────────────────────────────────────────────── */

function initHamburgerMenu() {
  const btn  = document.getElementById('hamburger-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  const toggle = (force) => {
    const isOpen = force ?? !btn.classList.contains('active');
    btn.classList.toggle('active', isOpen);
    menu.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  };

  btn.addEventListener('click', () => toggle());

  // Close on any mobile link click
  menu.querySelectorAll('.mobile-link, .btn-primary').forEach(link => {
    link.addEventListener('click', () => toggle(false));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      toggle(false);
    }
  });
}


/* ──────────────────────────────────────────────────────────────
   SCROLL REVEAL — Intersection Observer
   ────────────────────────────────────────────────────────────── */

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.10,
    rootMargin: '0px 0px -40px 0px',
  });

  elements.forEach(el => observer.observe(el));
}


/* ──────────────────────────────────────────────────────────────
   MODAL — open / close / populate
   ────────────────────────────────────────────────────────────── */

function initModal() {
  const overlay  = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');
  const teamGrid = document.getElementById('team-grid');

  if (!overlay || !closeBtn || !teamGrid) return;

  // Open on card click
  teamGrid.addEventListener('click', handleCardActivate);
  teamGrid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardActivate(e);
    }
  });

  function handleCardActivate(e) {
    const card = e.target.closest('[data-member-id]');
    if (!card) return;
    openModal(Number(card.dataset.memberId));
  }

  // Close handlers
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closeModal();
    }
  });
}

function openModal(id) {
  const m = TEAM.find(x => x.id === id);
  if (!m) return;

  // Populate fields
  const avatar = document.getElementById('modal-avatar');
  avatar.innerHTML = `<img src="${m.avatar}" alt="${m.name}" class="w-20 h-20 rounded-full mx-auto object-cover border-2 border-gray-200">`;
  avatar.style.background = '';

  document.getElementById('modal-name-heading').textContent = m.name;
  document.getElementById('modal-role').textContent = m.role;
  document.getElementById('modal-bio').textContent = m.bio;

  // Education (inside <p>, second child is the <span>)
  const eduEl = document.getElementById('modal-edu');
  eduEl.querySelector('span').textContent = m.edu;

  // Skills
  document.getElementById('modal-skills').innerHTML =
    m.skills.map(s => `<span class="tag">${s}</span>`).join('');

  // Project count
  document.getElementById('modal-project-count').textContent =
    `${m.projectCount} dự án`;

  // Links
  document.getElementById('modal-portfolio-link').href = m.portfolio;
  document.getElementById('modal-email-link').href     = m.email;

  // Show overlay
  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';

  // Focus trap: move focus into modal
  document.getElementById('modal-close').focus();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}


/* ──────────────────────────────────────────────────────────────
   RIPPLE EFFECT — all .btn-primary elements
   ────────────────────────────────────────────────────────────── */

function initRipple() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-primary');
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const diameter = Math.max(rect.width, rect.height) * 2.2;
    const x = e.clientX - rect.left - diameter / 2;
    const y = e.clientY - rect.top  - diameter / 2;

    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.cssText = `
      width: ${diameter}px;
      height: ${diameter}px;
      left: ${x}px;
      top: ${y}px;
    `;
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });
}


/* ──────────────────────────────────────────────────────────────
   CTA BUTTON — smooth scroll to projects
   ────────────────────────────────────────────────────────────── */

function initCTA() {
  const cta = document.getElementById('cta-explore');
  if (!cta) return;
  cta.addEventListener('click', () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  });
}


/* ──────────────────────────────────────────────────────────────
   BOOTSTRAP
   ────────────────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  // Render dynamic content first
  renderTeamCards();
  renderProjects();

  // Then wire up behaviors (must happen after DOM is populated)
  initScrollReveal();
  initStickyHeader();
  initHamburgerMenu();
  initModal();
  initRipple();
  initCTA();

  console.log('%c🚀 Walvox Studio Portfolio loaded', 'color:#F59E0B;font-weight:bold;font-size:14px;');
});
