/* =============================================
   script.js — lijunfa Portfolio v3
   ============================================= */

const PROJECTS = [
  {
    id: "travel",
    title: "세계의 아름다운 풍경을 보러 다녔어요",
    thumbnail: "images/travel_thumb.jpg",
    role: "여행 / 2025~2026",
    featured: true,
    description: "세상은 넓고 아름다운 곳이 정말 많습니다. 틈틈이 여행을 다니며 눈에 담아온 풍경들을 소개합니다.",
    detailImages: ["images/travel/01.jpg","images/travel/02.jpg","images/travel/03.jpg","images/travel/04.jpg","images/travel/05.jpg","images/travel/06.jpg","images/travel/07.jpg"]
  },
  {
    id: "girlfriend",
    title: "저를 많이 사랑해주는 여자친구가 있어요",
    thumbnail: "images/girlfriend_thumb.jpg",
    role: "소중한 사람 / 2025~2026",
    featured: false,
    description: "세상에서 제일 소중한 사람입니다. 항상 옆에 있어줘서 고마워요.",
    detailImages: ["images/girlfriend/01.jpg","images/girlfriend/02.jpg","images/girlfriend/03.jpg","images/girlfriend/04.jpg","images/girlfriend/05.jpg"]
  },
  {
    id: "food",
    title: "친구들과 맛있는 음식을 많이 먹었어요",
    thumbnail: "images/food_thumb.jpg",
    role: "맛집 탐방 / 2025~2026",
    featured: false,
    description: "맛있는 음식은 혼자보다 함께 먹을 때 더 맛있습니다. 친구들과 함께한 소중한 식사들의 기록입니다.",
    detailImages: ["images/food/01.jpg","images/food/02.jpg","images/food/03.jpg","images/food/04.jpg"]
  },
  {
    id: "game",
    title: "주말에 심심할 때는 게임을 즐겨요",
    thumbnail: "images/game_thumb.jpg",
    role: "취미 / 2025~2026",
    featured: false,
    description: "주말의 여유로운 시간엔 게임으로 스트레스를 풀곤 합니다. 지는 건 싫지만 즐기는 게 먼저입니다!",
    detailImages: ["images/game2/01.jpg","images/game2/02.jpg","images/game2/03.jpg","images/game2/04.jpg"]
  }
];

/* ---- 커스텀 커서 ---- */
const cursor = document.querySelector('.custom-cursor');
if (cursor) {
  window.addEventListener('mousemove', function(e) {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });
}

/* ---- 스크롤: 네비바 + 위로가기 ---- */
const navbar = document.querySelector('#navbar');
const topBtn = document.querySelector('.back-to-top-btn');
window.addEventListener('scroll', function() {
  if (window.scrollY > 60) {
    if (navbar) navbar.classList.add('scrolled');
    if (topBtn) topBtn.classList.add('visible');
  } else {
    if (navbar) navbar.classList.remove('scrolled');
    if (topBtn) topBtn.classList.remove('visible');
  }
});

/* ---- 스크롤 등장 애니메이션 (Godly 스타일) ---- */
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length > 0) {
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(function(el) { observer.observe(el); });
}

/* ---- index.html: 카드 렌더링 ---- */
function renderProjects() {
  const list = document.querySelector('#project-list');
  if (!list) return;

  PROJECTS.forEach(function(project) {
    const li = document.createElement('li');
    li.classList.add('reveal');
    if (project.featured) li.classList.add('featured');
    li.innerHTML =
      '<a href="project.html?id=' + project.id + '">' +
        '<img src="' + project.thumbnail + '" alt="' + project.title + '">' +
        '<div class="card-overlay">' +
          '<h3>' + project.title + '</h3>' +
          '<p class="card-role">' + project.role + '</p>' +
        '</div>' +
      '</a>';
    list.appendChild(li);

    // 카드도 IntersectionObserver 적용
    observer2.observe(li);

    // 커서 반응
    if (cursor) {
      li.addEventListener('mouseenter', function() { cursor.classList.add('big'); });
      li.addEventListener('mouseleave', function() { cursor.classList.remove('big'); });
    }
  });
}

const observer2 = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

if (document.querySelector('#project-list')) {
  renderProjects();
}

/* ---- 라이트박스 ---- */
var lightboxImages = [], lightboxIndex = 0;

function openLightbox(images, index) {
  lightboxImages = images; lightboxIndex = index;
  updateLightbox();
  document.getElementById('lightbox').classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('show');
  document.body.style.overflow = '';
}
function updateLightbox() {
  document.getElementById('lightbox-img').src = lightboxImages[lightboxIndex];
  document.getElementById('lightbox-counter').textContent = (lightboxIndex+1) + ' / ' + lightboxImages.length;
}
function prevImage() { lightboxIndex = (lightboxIndex-1+lightboxImages.length)%lightboxImages.length; updateLightbox(); }
function nextImage() { lightboxIndex = (lightboxIndex+1)%lightboxImages.length; updateLightbox(); }

var lbClose = document.querySelector('.lightbox-close');
var lbPrev  = document.querySelector('.lightbox-prev');
var lbNext  = document.querySelector('.lightbox-next');
var lbOverlay = document.getElementById('lightbox');
if (lbClose)   lbClose.addEventListener('click', closeLightbox);
if (lbPrev)    lbPrev.addEventListener('click', prevImage);
if (lbNext)    lbNext.addEventListener('click', nextImage);
if (lbOverlay) lbOverlay.addEventListener('click', function(e){ if(e.target===lbOverlay) closeLightbox(); });
document.addEventListener('keydown', function(e) {
  if (!lbOverlay || !lbOverlay.classList.contains('show')) return;
  if (e.key==='ArrowLeft')  prevImage();
  if (e.key==='ArrowRight') nextImage();
  if (e.key==='Escape')     closeLightbox();
});

/* ---- project.html: 상세 렌더링 ---- */
function renderDetail(project) {
  var container = document.querySelector('#detail-content');
  if (!container) return;
  document.title = project.title + ' — lijunfa';

  var galleryHTML = '';
  if (project.detailImages && project.detailImages.length > 0) {
    var imgTags = project.detailImages.map(function(src, i) {
      return '<img src="' + src + '" alt="사진 '+(i+1)+'" data-index="'+i+'">';
    }).join('');
    galleryHTML = '<p class="gallery-title">Photo Gallery — 클릭하면 크게 볼 수 있어요</p><div class="photo-gallery">'+imgTags+'</div>';
  }

  container.innerHTML =
    '<img class="detail-hero-img" src="'+project.thumbnail+'" alt="'+project.title+'">' +
    '<div class="detail-info">' +
      '<p class="detail-role">'+project.role+'</p>' +
      '<h1>'+project.title+'</h1>' +
      '<p>'+project.description+'</p>' +
    '</div>' + galleryHTML;

  container.querySelectorAll('.photo-gallery img').forEach(function(img) {
    img.addEventListener('click', function() {
      openLightbox(project.detailImages, parseInt(img.getAttribute('data-index')));
    });
  });
}

if (document.querySelector('#project-detail')) {
  var params = new URLSearchParams(window.location.search);
  var projectId = params.get('id');
  if (!projectId) { window.location.href = 'index.html'; }
  else {
    var found = PROJECTS.find(function(p){ return p.id === projectId; });
    if (!found) { window.location.href = 'index.html'; }
    else { renderDetail(found); }
  }
}
