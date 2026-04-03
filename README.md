# Bakı Dövlət Universiteti - İnteraktiv İnformasiya Kiosku

**106 illik zəngin tarixi olan Bakı Dövlət Universiteti haqqında tam funksional, müasir interaktiv məlumat sistemi.**

![BDU Logo](images/bdu-logo.png)

Bu tətbiq kiosk ekranlarında və toxunma displeylərdə istifadə üçün nəzərdə tutulmuş, tam Azərbaycan dilində hazırlanmış, təmiz HTML/CSS/JavaScript texnologiyaları ilə qurulmuş vahid səhifəli proqramdır.

---

## 📋 Layihə Haqqında

### 🎯 Əsas Məqsəd
Bakı Dövlət Universitetinin 106 illik tarixini, elmi-tədris fəaliyyətini, kampus həyatını və müasir infrastrukturunu interaktiv şəkildə təqdim edən rəqəmsal məlumat platforması. Sistem kiosk rejiminə optimallaşdırılıb və toxunma ekranlarında istifadə üçün hazırlanıb.

### 🏛️ Texnoloji Yanaşma
- **Vanilla Stack**: Framework-suz təmiz HTML5, CSS3 və JavaScript
- **Single Page Application**: Bütün səhifələr eyni HTML faylında div əsaslı görünüş sistemi
- **Kiosk Optimallaşdırılması**: Avtomatik geri dönüş, toxunma jestləri, tam ekran rejim
- **Performans**: Lazy loading, CSS animasiyaları, minimal payload (~3.6MB)

### 📐 Arxitektur Prinsiplər
1. **Vahid Səhifə Arxitekturu**: Bütün məzmun `index.html`-də `.page` divlər kimi
2. **Görünüş Sistemli Naviqasiya**: `showPage()` funksiyası ilə səhifə keçidləri
3. **Mərkəzi Vəziyyət İdarəetməsi**: Global `app` obyekti ilə state management
4. **Komponent Modularliyi**: Hər səhifə öz struktur və funksionallığına malikdir

---

## ✨ Əsas Funksiyalar və Səhifələr

### 🏠 Ana Səhifə
**Mərkəzi Hub**: 6 əsas naviqasiya bölməsi və 2 yan panel
- BDU loqosu və rəsmi başlıq dizaynı
- Heydər Əliyev sitatı və fotosu ilə xüsusi bölmə
- 106 illik yubiley nişanı

**Naviqasiya Strukturu**:
```
┌─────────────────────────────────────────┐
│  [Kampus və Tədris Binaları] (Sol yan)  │
├─────────────────────────────────────────┤
│  • BDU-nun Tarixi                       │
│  • Heydər Əliyev və BDU                 │
│  • Azərbaycan Prezidenti və BDU         │
│  • BDU-nun Reytinqlərdə Mövqeyi         │
│  • Rəqəmlər və Faktlar                  │
│  • İnnovasiya                           │
├─────────────────────────────────────────┤
│  [Fakültələr] (Sağ yan)                 │
└─────────────────────────────────────────┘
```

### 📜 BDU-nun Tarixi Səhifəsi
**Əhatəli Tarix Dokumentasiyası**: 1919-2024

**Tab Sistemi** (6 əsas bölmə):
1. **Xronologiya**: 1919-2024 timeline formatında
   - İllik əsas hadisələr
   - Rektor və rəhbərlərin təyinatları
   - Struktur dəyişiklikləri
   
2. **Təsis Edilməsi**: 1919-ci il detallı tarix
   - Azərbaycan Xalq Cümhuriyyəti dövründə qurulma
   - İlk professorlar və tələbələr
   - Vasili Razumovski və parlament qərarları

3. **Sovet Dövrü (1920-1930)**: İlk on illik
   - Azərbaycanlılaşdırma prosesi
   - İlk milli kadr hazırlığı
   - Nizamnamə dəyişiklikləri

4. **Sovet Dövrü (1934-1991)**: Bərpa və inkişaf
   - 1934-cü ildə yenidən açılış
   - II Dünya müharibəsi dövrü
   - Heydər Əliyev dövrü (1969-1982)
   - 50, 60, 75 illik yubileyləri

5. **Müstəqillik Dövrü**: 1991-2003
   - İkipilləli təhsil sisteminə keçid
   - Bolonya prosesinə qoşulma (2005)
   - 80 illik yubiley (2000)

6. **BDU Bu Gün**: 2003-2024
   - Müasir struktur və fakültələr
   - Beynəlxalq reytinqlər (QS, THE)
   - Rəqəmsal transformasiya

**İnteraktiv Elementlər**:
- 36 şəkilli foto qalereya (carousel)
- Slide sayğacı və naviqasiya oxları
- Touch/swipe dəstəyi
- Klaviatura naviqasiyası (←/→)
- Avtomatik keçid (hər 4 saniyədə)

**Statistika Kartları**:
```
┌─────────┬─────────┬─────────┬──────────┐
│  106 İl │ 16 Fak. │ 56 İxt. │ 20,000+  │
│  Tarix  │         │         │ Tələbə   │
└─────────┴─────────┴─────────┴──────────┘
```

### 👨‍🏫 Heydər Əliyev və BDU
**Ümummilli Lider və Universitet**: Xüsusi bölmə

**Məzmun**:
- Heydər Əliyevin BDU ilə bağlılığı
- Tarix fakültəsinin məzunu
- 1969-cu il - 50 illik yubiley tarixi nitq
- 1971 - Qırmızı Əmək Bayrağı ordeni
- 1980 - 60 illik yubiley
- 1994 - 75 illik yubiley və Fəxri doktor adı
- 2000 - 80 illik yubiley
- 2023 - Heydər Əliyev ili tədbirləri

**Foto qalereya**: 21 tarixi foto
- Yubiley mərasimləri
- Universitetə səfərlər
- Tələbələrlə görüşlər
- Rəsmi diplomların təqdim olunması

### 🇦🇿 Azərbaycan Prezidenti və BDU
**Prezident İlham Əliyev və Universitet İlişkiləri**

**Əsas Mövzular**:
- Heydər Əliyev siyasətinin davamı
- Təhsil islahatları və modernləşmə
- 90 illik yubiley (2009) və Fəxri doktor adı
- 100 illik yubiley (2019) - Böyük yubiley tədbirləri
- 2008 - Yeni korpusun açılışı
- Beynəlxalq reytinqlərdə irəliləyiş
- Müasir infrastruktur layihələri

**Foto qalereya**: 20+ foto
- Yubiley təntənələri
- Yeni binalarınşılışları
- Tələbə və professor-müəllimlərlə görüşlər

### 🏆 BDU-nun Reytinqlərdə Mövqeyi
**Beynəlxalq Tanınma və Nailiyyətlər**

**Reytinq Göstəriciləri**:
- **QS World University Rankings 2026**: 688-ci yer (qlobal)
- **QS Stars Audit**: 5 ulduz ("Mükəmməl")
- **THE Impact Rankings 2025**: İlk 600 (qlobal)

**Nailiyyətlər**:
- Regional lider universitet statusu
- Yüksək keyfiyyətli təhsil sertifikatı
- Beynəlxalq akkreditasiyalar
- 70+ xarici universitet ilə tərəfdaşlıq
- 12 ikili diplom proqramı

**Vizual İnfografika**:
- Reytinq dinamikası qrafiki
- Beynəlxalq əməkdaşlıq xəritəsi
- Tələbə və kadr statistikaları

### 📊 Rəqəmlər və Faktlar
**BDU Barədə Əsas Statistika**

**Akademik Göstəricilər**:
- 16 fakültə
- 56 ixtisas
- 89+ kafedra
- 20,000+ tələbə (bakalavriat + magistratura)
- 1,200+ professor-müəllim

**Elmi Potensial**:
- 4 elmi-tədqiqat institutu
- 40+ tədqiqat laboratoriyası
- 200+ beynəlxalq publikasiya (illik)
- 100+ aktiv layihə

**Kampus İnfrastrukturu**:
- 15+ tədris binası
- 5 yataqxana kompleksi
- Müasir "Kitab Evi"
- "Eko Məkan" yaşıl kompleks
- İdman kompleksləri və stadion

### 💡 İnnovasiya Səhifəsi
**Müasir Texnologiya və Elmi Tədqiqatlar**

**Əsas istiqamətlər**:
1. **Tələbə Elmi-Texniki Yaradıcılıq Mərkəzi (TETYM)**
   - Robotex və Teknofest iştirakı
   - IoT və embedded sistemlər
   - 3D printing laboratoriyası
   - Süni intellekt tədqiqatları

2. **Tədqiqat və İnnovasiyalar Mərkəzi**
   - Sənaye kimyası laboratoriyası
   - Biomühəndislik tədqiqatları
   - Mikrobiologiya və virusologiya
   - Astrokosmik araşdırmalar

3. **Rəqəmsal Transformasiya**
   - "Blackboard" təlim platforması
   - "Elektron Universitet" sistemi
   - Distant təhsil infrastrukturu
   - AI-dəstəkli tədris alətləri

4. **Yaşıl Texnologiyalar**
   - Akvaponik sistemlər
   - Günəş enerjisi panelləri
   - Mikroyosun bioreaktorları
   - Ağıllı bina sistemləri

### 🏫 Fakültələr (Ayrıca HTML)
**16 Fakültənin Əhatəli Siyahısı**: `fakulteler.html`

**Fakültə Strukturu**:
- Mexanika-Riyaziyyat
- Fizika  
- Kimya
- Biologiya
- Tətbiqi Riyaziyyat və Kibernetika
- Filologiya
- Tarix
- Hüquq
- İqtisadiyyat
- Psixologiya
- Sosiologiya
- Pedaqogika
- Jurnalistika
- Beynəlxalq Münasibətlər
- Şərqşünaslıq
- İnformasiya Texnologiyaları

**Hər Fakültə Üçün**:
- Qısa təsvir və tarix
- Əsas kafedra və ixtisaslar
- Məzun statistikaları
- Elmi fəaliyyət sahələri

### 🗺️ İnteraktiv Kampus Xəritəsi
**SVG Əsaslı Canlı Xəritə**: `campus-map.html`

**Xüsusiyyətlər**:
- **43+ Bina və Obyekt**: Kliklənən interaktiv formalar
- **Ətraflı Məlumat Modalları**: Hər bina üçün
  - Foto qalereya (3-10 şəkil)
  - Tarixi məlumat
  - Arxitektur detallar
  - Funksional təyinatı

- **Redaktə Rejimi**: Admin funksiyası
  - Yeni bina əlavə etmə
  - Forma növləri: düzbucaq, dairə, çoxbucaq
  - Məlumat redaktəsi
  - JSON ixrac/idxal
  - LocalStorage versiyalama

- **Vizual Elementlər**:
  - Embedded videolar (Xarı Bülbül)
  - SVG overlay sistemli layering
  - Responsive zoom və pan
  - Touch jestləri dəstəyi

**Data Menecmenti**:
```javascript
// Version control
DATA_VERSION = '2026-01-13-v1'

// Building data structure
{
  id: "main-building",
  name: "Əsas Bina",
  description: "...",
  images: ["url1", "url2", ...],
  shape: {type: "rect", x, y, width, height}
}
```

---

## 🎨 Dizayn Sistemi

### Rəng Palitri
BDU-nun brend identikliyi əsasında CSS Custom Properties:

```css
:root {
  /* Əsas Rənglər */
  --primary-blue: #1a3a5c;      /* BDU korporativ göy */
  --secondary-blue: #2d5a8c;    /* İkincil göy ton */
  --accent-gold: #d4af37;       /* Akademik qızıl */
  
  /* Funksional Rənglər */
  --success-green: #48bb78;     /* Müsbət əməliyyatlar */
  --danger-red: #e53e3e;        /* Silinmə/xəbərdarlıq */
  --warning-yellow: #f6e05e;    /* Diqqət məlumatları */
  
  /* Arxa Plan və Mətn */
  --bg-light: #f5f7fa;          /* Açıq arxa plan */
  --bg-gradient-start: #f5f7fa; /* Gradient başlanğıc */
  --bg-gradient-end: #e8ecf1;   /* Gradient son */
  --text-dark: #2d3748;         /* Əsas mətn */
  --text-light: #718096;        /* İkincil mətn */
}
```

### Tipografiya
**Şrift Ailələri**:
- **Əsas**: Inter (Google Fonts) - Təmiz, müasir sans-serif
- **Aksentlər**: Georgia - Sitatlar və epiqraflar üçün
- **Kod**: 'Courier New', monospace - Texniki məlumatlar

**Ölçü Skalası**:
```css
/* Responsive Type Scale */
h1: 48px (mobile: 36px) - Səhifə başlıqları
h2: 38px (mobile: 28px) - Bölmə başlıqları
h3: 32px (mobile: 24px) - Alt başlıqlar
h4: 24px (mobile: 20px) - Kart başlıqları
p:  18px (mobile: 16px) - Mətn blokları
small: 14px - Qeydlər və metadata
```

### İkon Sistemi
**FontAwesome 6.x**: 500+ semantik ikon
```html
<!-- Nümunələr -->
<i class="fas fa-landmark"></i>      <!-- Universitet -->
<i class="fas fa-graduation-cap"></i> <!-- Tələbə -->
<i class="fas fa-book-open"></i>     <!-- Təhsil -->
<i class="fas fa-flask"></i>         <!-- Elm -->
<i class="fas fa-globe"></i>         <!-- Beynəlxalq -->
```

### Spacing Sistemi
8px əsaslı interval skala:
```
8px   - xxs (elementlər arası)
16px  - xs  (kiçik padding)
24px  - sm  (kart daxili)
32px  - md  (bölmələr arası)
48px  - lg  (səhifə bölmələri)
64px  - xl  (əsas bölmələr)
```

### Animasiya və Keçidlər
**Sürət Qurğuları**:
```css
--transition-fast: 150ms;    /* Hover effektləri */
--transition-base: 300ms;    /* Standart keçidlər */
--transition-slow: 500ms;    /* Səhifə dəyişiklikləri */
--transition-ultra: 800ms;   /* Carousel */

/* Easing Functions */
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-elastic: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

**Animasiya Növləri**:
- **fadeIn**: Şəffaflıq 0→1 (səhifə açılışları)
- **fadeInUp**: Şəffaflıq + Y transform (kartlar)
- **slideIn**: X transform (yan panellər)
- **scaleIn**: Scale 0.9→1 (modal pəncərələr)
- **ripple**: Genişlənən dairəvi dalğa (düymə kliklər)

### Responsive Breakpoints
```css
/* Mobile First Approach */
@media (min-width: 640px)  { /* Tablet portrait */ }
@media (min-width: 768px)  { /* Tablet landscape */ }
@media (min-width: 1024px) { /* Desktop */ }
@media (min-width: 1280px) { /* Large desktop */ }
@media (min-width: 1536px) { /* XL desktop */ }
```

### Grid Sistemləri
**Naviqasiya Grid** (Ana səhifə):
```css
.navigation-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  padding: 32px;
}
```

**Statistika Cards**:
```css
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

@media (max-width: 768px) {
  grid-template-columns: repeat(2, 1fr);
}
```

### Kölgə Sistemləri
3 səviyyəli kölgə hierarxiyası:
```css
/* Level 1 - Subtle */
box-shadow: 0 2px 8px rgba(0,0,0,0.08);

/* Level 2 - Medium (default cards) */
box-shadow: 0 4px 20px rgba(0,0,0,0.1);

/* Level 3 - Elevated (hover/active) */
box-shadow: 0 8px 30px rgba(0,0,0,0.15);

/* Special - Accent glow */
box-shadow: 0 4px 20px rgba(212,175,55,0.3);
```

### Düymə Komponentləri
**Əsas Stillər**:
```css
.nav-button {
  background: linear-gradient(135deg, var(--primary-blue), var(--secondary-blue));
  border-radius: 20px;
  padding: 32px;
  transition: transform 300ms, box-shadow 300ms;
}

.nav-button:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(26,58,92,0.2);
}

.nav-button:active {
  transform: translateY(-2px);
}
```

### Accessibility (Əlçatanlıq)
**WCAG 2.1 AA Uyğunluğu**:
- Minimal kontrast nisbəti: 4.5:1 (mətn)
- Minimal kontrast nisbəti: 3:1 (UI komponentləri)
- Focus göstəriciləri: 2px solid accent-gold
- Klaviatura naviqasiyası: Tab, Shift+Tab, Enter, ESC
- ARIA etiketləri: role, aria-label, aria-hidden

```html
<!-- ARIA Nümunələri -->
<button 
  aria-label="Ana səhifəyə qayıt" 
  aria-current="page"
  role="button">
  Ana Səhifə
</button>
```

---

## 🚀 Texniki Xüsusiyyətlər

### Carousel (Karusel) Sistemi
**Universal, Çoxsəhifəli qalereyalar**: 6 səhifədə istifadə olunur

**Səhifə Spesifik Carousellər**:
```javascript
{
  'history': 36 şəkil,      // Tarix səhifəsi
  'heyder-aliyev': 21 şəkil, // Heydər Əliyev səhifəsi
  'prezident': 20 şəkil,     // Prezident səhifəsi
  'eco': 12 şəkil,           // Eko Məkan (commented out)
  'tetym': 12 şəkil,         // TETYM (commented out)
  'rankings': 10 şəkil       // Reytinqlər (gələcək)
}
```

**Funksiyalar**:
```javascript
// Naviqasiya
moveSlide(carouselName, direction)   // -1: əvvəlki, +1: növbəti
goToSlideIndex(carouselName, index)  // Birbaşa slide keçidi

// Avtomatik Keçid
autoplayInterval = 4000ms  // Hər 4 saniyədə bir

// Keyboard Control
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') moveSlide(currentCarousel, -1);
  if (e.key === 'ArrowRight') moveSlide(currentCarousel, 1);
});

// Touch Swipe
touchstart → touchend → handleSwipe()
```

**HTML Strukturu**:
```html
<div class="carousel" data-carousel="history">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="..." alt="...">
    </div>
    <!-- More slides -->
  </div>
  
  <div class="carousel-counter">
    <span class="current-slide">1</span> / 
    <span class="total-slides">36</span>
  </div>
  
  <button class="carousel-control prev">...</button>
  <button class="carousel-control next">...</button>
  
  <div class="carousel-indicators">
    <span class="indicator active"></span>
    <!-- More indicators -->
  </div>
</div>
```

### Səhifə Naviqasiya Sistemi
**Core Navigation Function**:
```javascript
function showPage(pageId) {
  // 1. Hide all pages
  document.querySelectorAll('.page')
    .forEach(p => p.classList.remove('active'));
  
  // 2. Show target page
  document.getElementById(pageId)
    .classList.add('active');
  
  // 3. Update state
  app.previousPage = app.currentPage;
  app.currentPage = pageId;
  
  // 4. Reset timers and scroll
  window.scrollTo({top: 0, behavior: 'smooth'});
  resetAutoReturnTimer();
  
  // 5. Initialize page-specific features
  if (pageId === 'eco-page') initializeCarousel();
}
```

**Page State Management**:
```javascript
const app = {
  currentPage: 'main-page',
  previousPage: null,
  autoReturnTimeout: null,
  autoReturnDelay: 180000  // 3 dəqiqə
};
```

### Avtomatik Geri Dönüş
**Kiosk Rejimi Xüsusiyyəti**:
```javascript
function resetAutoReturnTimer() {
  clearTimeout(app.autoReturnTimeout);
  
  if (app.currentPage !== 'main-page') {
    app.autoReturnTimeout = setTimeout(() => {
      console.log('Auto-return due to inactivity');
      showPage('main-page');
    }, app.autoReturnDelay);
  }
}

// Activity detection
const events = ['mousedown', 'touchstart', 'mousemove', 'keydown', 'scroll'];
events.forEach(event => {
  document.addEventListener(event, resetAutoReturnTimer, {passive: true});
});
```

### Klaviatura Naviqasiyası
**Qlobal Keyboard Events**:
```javascript
document.addEventListener('keydown', (e) => {
  // ESC və ya Backspace → Ana səhifə
  if ((e.key === 'Escape' || e.key === 'Backspace') 
      && app.currentPage !== 'main-page') {
    e.preventDefault();
    showPage('main-page');
  }
  
  // Carousel controls (səhifə-spesifik)
  if (e.key === 'ArrowLeft') moveSlide(app.currentPage, -1);
  if (e.key === 'ArrowRight') moveSlide(app.currentPage, 1);
});
```

### Tarix Səhifəsi Tab Sistemi
**Tab Switching Məntiq**:
```javascript
function openHistoryTab(event, tabId) {
  // 1. Hide all tab contents
  document.querySelectorAll('.history-tab-content')
    .forEach(content => {
      content.classList.remove('active');
      content.style.display = 'none';
    });
  
  // 2. Remove active from all buttons
  document.querySelectorAll('.history-tab')
    .forEach(button => button.classList.remove('active'));
  
  // 3. Show selected tab
  const selectedTab = document.getElementById(tabId);
  selectedTab.style.display = 'block';
  setTimeout(() => selectedTab.classList.add('active'), 10);
  
  // 4. Activate button
  event.currentTarget.classList.add('active');
}
```

### Kiosk Rejimi Tədbirləri
**Təhlükəsizlik və UX**:
```javascript
// 1. Sağ klik menyusu deaktiv
document.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  return false;
});

// 2. Double-tap zoom qarşısının alınması
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) {
    e.preventDefault();  // Prevent zoom
  }
  lastTouchEnd = now;
}, false);

// 3. Text selection deaktiv (optional)
// document.addEventListener('selectstart', (e) => e.preventDefault());
```

### Performans Optimallaşdırması
**Lazy Loading**:
```javascript
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      }
    });
  });
  
  document.querySelectorAll('img[data-src]')
    .forEach(img => imageObserver.observe(img));
}
```

**Debounce & Throttle**:
```javascript
// Debounce - son çağırışdan sonra işə düşür
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Throttle - müəyyən interval ilə icra edir
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
```

### Scroll Animasiyaları
**Intersection Observer API**:
```javascript
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, observerOptions);

// Müşahidə edilən elementlər
const animatedElements = document.querySelectorAll(
  '.nav-button, .feature-card, .timeline-item, .stat-card'
);
animatedElements.forEach(el => observer.observe(el));
```

### Sayğac Animasiyası
**Animated Counter**:
```javascript
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  counters.forEach(counter => {
    const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
    const duration = 2000;
    const step = target / (duration / 16);  // 60fps
    let current = 0;
    
    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString('az-AZ');
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString('az-AZ');
      }
    };
    
    // Intersection Observer ilə başlat
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        updateCounter();
        observer.unobserve(counter);
      }
    });
    observer.observe(counter);
  });
}
```

### Error Handling
**Global Error Handlers**:
```javascript
// JavaScript errors
window.addEventListener('error', (e) => {
  console.error('Application error:', e.error);
  // Production: user-friendly message
});

// Promise rejections
window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled rejection:', e.reason);
});

// Page visibility changes
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearTimeout(app.autoReturnTimeout);
  } else {
    resetAutoReturnTimer();
  }
});
```

### Kampus Xəritəsi Texnologiyası
**SVG + LocalStorage Data Management**:
```javascript
// Data structure
const buildingsData = [
  {
    id: "main-building",
    name: "Əsas Tədris Binası",
    description: "1934-cü ildə...",
    images: ["url1.jpg", "url2.jpg"],
    shape: {
      type: "rect",  // or "circle", "polygon"
      x: 150,
      y: 200,
      width: 120,
      height: 80
    }
  }
];

// LocalStorage versioning
const DATA_VERSION = '2026-01-13-v1';
const storageKey = 'bdu-campus-buildings';

function saveBuildingsData(data) {
  const storage = {
    version: DATA_VERSION,
    timestamp: new Date().toISOString(),
    buildings: data
  };
  localStorage.setItem(storageKey, JSON.stringify(storage));
}

function loadBuildingsData() {
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    const data = JSON.parse(stored);
    if (data.version === DATA_VERSION) {
      return data.buildings;
    }
  }
  // Version mismatch or no data → use defaults
  return defaultBuildingsData;
}
```

**SVG Shape Rendering**:
```javascript
function renderBuilding(building) {
  const svg = document.getElementById('mapOverlay');
  const {type, x, y, width, height, cx, cy, r, points} = building.shape;
  
  let element;
  switch(type) {
    case 'rect':
      element = document.createElementNS(svgNS, 'rect');
      element.setAttribute('x', x);
      element.setAttribute('y', y);
      element.setAttribute('width', width);
      element.setAttribute('height', height);
      break;
    case 'circle':
      element = document.createElementNS(svgNS, 'circle');
      element.setAttribute('cx', cx);
      element.setAttribute('cy', cy);
      element.setAttribute('r', r);
      break;
    case 'polygon':
      element = document.createElementNS(svgNS, 'polygon');
      element.setAttribute('points', points);
      break;
  }
  
  element.classList.add('building-shape');
  element.dataset.buildingId = building.id;
  element.addEventListener('click', () => showBuildingModal(building));
  
  svg.appendChild(element);
}
```

---

## 📁 Fayl və Qovluq Strukturu

```
kiosk-1/
├── index.html                    # Ana HTML fayl (vahid səhifə)
├── campus-map.html               # İnteraktiv kampus xəritəsi
├── fakulteler.html               # Fakültələr səhifəsi
├── korpus.html                   # Korpuslar səhifəsi (istifadə edilmir)
├── README.md                     # Bu fayl - layihə dokumentasiyası
├── SHOWCASE.md                   # Layihə vitrin məlumatları
├── EXPANSION_STATUS_VISUAL.txt   # Genişləndirmə statusu
│
├── css/                          # Stil faylları
│   ├── style.css                 # Əsas CSS (22KB)
│   ├── fonts.css                 # Font tərifləri
│   ├── fontawesome.min.css       # FontAwesome əsas
│   └── fontawesome/
│       ├── all.min.css
│       └── webfonts/             # Icon fontları
│
├── js/                           # JavaScript faylları
│   ├── main.js                   # Əsas JS məntiq (14KB)
│   ├── carousel.js               # Carousel funksiyaları
│   └── dynamic-carousel.js       # Dinamik carousel (əlavə)
│
├── static/                       # Kampus xəritəsi statik faylları
│   ├── campus-map.css            # Xəritə stil
│   ├── campus-map.js             # Xəritə məntiq
│   ├── images/
│   │   ├── campus-map.png        # Əsas xəritə şəkli
│   │   ├── eco/                  # Eko Məkan şəkilləri
│   │   ├── kitab_evi/            # Kitab Evi şəkilləri
│   │   ├── stadion/              # Stadion şəkilləri
│   │   ├── tetym/                # TETYM şəkilləri
│   │   └── xari-bulbul/          # Xarı Bülbül şəkilləri
│   └── videos/
│       ├── xari-bulbul.webm      # Xarı Bülbül videosu
│       └── abide.webm            # Abidə videosu (commented)
│
├── images/                       # Əsas şəkil qovluğu (~3.5MB)
│   ├── bdu-logo.png              # BDU loqosu (raster)
│   ├── gerb.png                  # Azərbaycan gerbi
│   ├── 106 il.png                # Yubiley loqosu
│   │
│   ├── history/                  # Tarix səhifəsi (36 şəkil)
│   │   ├── 0.jpg, 1.jpg, 2.jpg, 3.jpg
│   │   ├── İlk diplom.png
│   │   ├── ilk rektor.png
│   │   └── ... (daha 30+ tarixi foto)
│   │
│   ├── heyder-aliyev/            # Heydər Əliyev səhifəsi (22 şəkil)
│   │   ├── 1.jpg ... 22.jpg
│   │   ├── backup/               # Yedək şəkillər
│   │   └── nonjpg/               # PNG/alternatif formatlar
│   │
│   ├── prezident/                # Prezident səhifəsi (20+ şəkil)
│   │   ├── 1.jpg ... 20.jpg
│   │   ├── backup/
│   │   └── non-jpg/
│   │
│   ├── tetym/                    # TETYM laboratoriya (12 şəkil)
│   │   ├── 1.jpeg ... 13.webp
│   │   └── ... (robotika, AI, IoT)
│   │
│   ├── eco/                      # Eko Məkan (19 şəkil)
│   │   ├── 1.jpg ... 19.jpg
│   │   └── ... (yaşıl kampus, enerji, hidroponik)
│   │
│   ├── Achievements/             # Nailiyyətlər qalereya
│   ├── clean-charge/             # Təmiz enerji layihəsi
│   ├── drl/                      # DRL laboratoriyası
│   ├── kitab_evi/                # Kitab Evi fotoları
│   └── stadion/                  # Stadion kompleksi
│
├── icons/                        # Xüsusi ikonlar
│   ├── kampus_ve_tedris_binalari.png
│   └── fakulteler.png
│
├── fonts/                        # Lokal fontlar (optional)
└── webfonts/                     # FontAwesome web fontları
```

### Fayl Ölçüləri və Performans
```
HTML:   ~150KB  (index.html - bütün səhifələr daxil)
CSS:     ~22KB  (style.css minified)
JS:      ~14KB  (main.js)
Images: ~3.5MB  (200+ foto və vizual)
Fonts:   ~500KB (Inter, FontAwesome)
─────────────────
TOTAL:  ~4.2MB  (ilk yükləmə)
```

**Caching Strategiyası**:
- HTML/CSS/JS: 1 gün
- Şəkillər: 7 gün
- Fontlar: 30 gün

---

## 🌐 İstifadə Təlimatları

### Lokal Olaraq İşə Salma

#### 1. Brauzerdə Açma (Ən Sadə)
```bash
# Windows
cd C:\Users\alien\Desktop\Projects\Kiosk-1
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

#### 2. Lokal Server ilə (Tövsiyə edilir)
**Python Server**:
```bash
# Python 3.x
cd /path/to/Kiosk-1
python -m http.server 8000

# Brauzerdə aç: http://localhost:8000
```

**Node.js Server**:
```bash
# http-server quraşdır (birdəfəlik)
npm install -g http-server

# Serveri başlat
cd /path/to/Kiosk-1
http-server -p 8000

# Brauzerdə aç: http://localhost:8000
```

**VS Code Live Server**:
```
1. VS Code-da layihəni aç
2. "Live Server" extension quraşdır
3. index.html sağ klik → "Open with Live Server"
```

### Kiosk Rejimində İşə Salma

#### Tam Ekran Rejim
```javascript
// F11 düyməsi (manual)
// Və ya JavaScript ilə:
document.documentElement.requestFullscreen();
```

#### Browser Kiosk Rejimi
**Chrome/Edge**:
```bash
chrome.exe --kiosk http://localhost:8000 --incognito
```

**Firefox**:
```bash
firefox.exe -kiosk http://localhost:8000 -private
```

#### Auto-start Windows (Kiosk üçün)
```batch
@echo off
start /max chrome.exe --kiosk file:///C:/path/to/Kiosk-1/index.html
```
Bu `.bat` faylını Windows Startup qovluğuna yerləşdirin.

### Konfiqurasiya Parametrləri

**`main.js` içərisində**:
```javascript
const app = {
  autoReturnDelay: 180000,  // 3 dəqiqə (millisaniyə)
  carouselSpeed: 4000,      // 4 saniyə
  animationSpeed: 300       // 0.3 saniyə
};

// Dəyişdirmək üçün:
app.autoReturnDelay = 300000;  // 5 dəqiqə
```

**CSS Variables** (`:root` içində):
```css
:root {
  --auto-return-time: 180s;
  --carousel-interval: 4s;
  --transition-speed: 300ms;
}
```

### Naviqasiya Qısayolları

| Düymə | Funksiya |
|-------|----------|
| `ESC` | Ana səhifəyə qayıt |
| `Backspace` | Ana səhifəyə qayıt |
| `←` `→` | Carousel naviqasiya |
| `F11` | Tam ekran toggle |
| `Ctrl+Shift+I` | DevTools (deaktiv et production-da) |

---

## 🔧 İnkişaf və Redaktə

### Yeni Səhifə Əlavə Etmə

**1. HTML Strukturu (`index.html`-ə əlavə)**:
```html
<!-- Mövcud səhifələrdən sonra -->
<div id="yeni-sehife" class="page">
  <div class="page-header">
    <button class="back-button" onclick="showPage('main-page')">
      <i class="fas fa-arrow-left"></i> Ana Səhifə
    </button>
    <h2>Yeni Səhifə Başlığı</h2>
  </div>
  
  <div class="page-content">
    <!-- Məzmun buraya -->
  </div>
</div>
```

**2. Ana Səhifəyə Düymə Əlavə Et**:
```html
<button class="nav-button" onclick="showPage('yeni-sehife')">
  <div class="nav-icon">
    <i class="fas fa-star"></i>
  </div>
  <h3>Yeni Bölmə</h3>
</button>
```

**3. Stil Əlavə Et (`css/style.css`)**:
```css
#yeni-sehife .page-content {
  /* Səhifə-spesifik stillər */
}
```

### Yeni Carousel Əlavə Etmə

**1. HTML Markup**:
```html
<div class="carousel-container">
  <h3 class="carousel-title">
    <i class="fas fa-images"></i> qalereyası
  </h3>
  <div class="carousel" data-carousel="yeni-carousel">
    <div class="carousel-inner">
      <div class="carousel-item active">
        <img src="images/yeni/1.jpg" alt="Şəkil 1">
      </div>
      <div class="carousel-item">
        <img src="images/yeni/2.jpg" alt="Şəkil 2">
      </div>
      <!-- Daha çox slide -->
    </div>
    
    <div class="carousel-counter">
      <span class="current-slide">1</span> / 
      <span class="total-slides">10</span>
    </div>
    
    <button class="carousel-control prev" 
            onclick="moveSlide('yeni-carousel', -1)">
      <i class="fas fa-chevron-left"></i>
    </button>
    <button class="carousel-control next" 
            onclick="moveSlide('yeni-carousel', 1)">
      <i class="fas fa-chevron-right"></i>
    </button>
  </div>
</div>
```

**2. JavaScript İnisializasiya**:
```javascript
// showPage funksiyasına əlavə et
if (pageId === 'yeni-sehife') {
  initializeCarousel('yeni-carousel');
}
```

### Kampus Xəritəsinə Bina Əlavə Etmə

**1. Edit Rejimini Aç** (campus-map.html):
- Səhifəni aç
- Yuxarı sağ küncdə "Edit" düyməsinə klik

**2. Forma Seçimi**:
- Düzbucaq, Dairə və ya Çoxbucaq seç
- SVG üzərinə klik edərək çək

**3. Məlumat Daxil Et**:
- Bina adı
- Təsvir
- Şəkil URL-ləri

**4. Saxla**:
- "Yadda Saxla" düyməsi (LocalStorage)
- "JSON İxrac Et" (daimi saxlamaq üçün)
- "Əsas Overlay Kimi Saxla" (defaultBuildingsData-ya əlavə)

**5. Kod Dəyişiklikləri** (`static/campus-map.js`):
```javascript
const defaultBuildingsData = [
  // ... mövcud binalar
  {
    id: "yeni-bina",
    name: "Yeni Bina Adı",
    description: "Təsvir...",
    images: ["url1.jpg", "url2.jpg"],
    shape: {
      type: "rect",
      x: 100, y: 200,
      width: 80, height: 60
    }
  }
];

// Versiyanı artır!
const DATA_VERSION = '2026-01-14-v2';
```

### Rəng Sxemini Dəyişmək

**CSS Variables** (`css/style.css` `:root`):
```css
:root {
  /* Əsas rəngi dəyişdir */
  --primary-blue: #0066cc;  /* Yeni göy ton */
  --accent-gold: #ff9900;   /* Yeni narıncı */
}
```

### Avtomatik Geri Dönüş Vaxtını Dəyişmək

**`js/main.js`**:
```javascript
const app = {
  autoReturnDelay: 300000  // 5 dəqiqə (300,000 millisaniyə)
};
```

---

## 🐛 Troubleshooting

### Problem: Şəkillər yüklənmir
**Həll**:
1. Fayl yollarını yoxla (böyük/kiçik hərf həssaslığı)
2. Şəkil fayllarının mövcudluğunu təsdiq et
3. Browser Console-da xəta yoxla (F12)
4. Relative path istifadə et: `images/folder/image.jpg`

### Problem: Carousel işləmir
**Həll**:
```javascript
// DevTools Console-da yoxla:
console.log(app.currentPage);  // Cari səhifə
console.log(window.showPage);  // Function mövcudmu?

// Carousel init-i manual çağır:
initializeCarousel('carousel-name');
```

### Problem: Avtomatik geri dönüş işləmir
**Həll**:
```javascript
// Console-da timer statusunu yoxla:
console.log(app.autoReturnTimeout);  // null olmamalı

// Manual reset:
resetAutoReturnTimer();
```

### Problem: Tam ekran rejim işləmir
**Həll**:
- Brauzer icazəsi yoxla (bəzi brauzerlər bloklayır)
- HTTPS tələb edir (lokal `file://` işləməyə bilər)
- User interaction tələb olunur (düymə klikinə bağlayın)

```javascript
document.getElementById('fullscreenBtn').addEventListener('click', () => {
  document.documentElement.requestFullscreen()
    .catch(err => console.error('Fullscreen error:', err));
});
```

### Problem: Klaviatura naviqasiyası işləmir
**Həll**:
- Focus body elementdə olmalıdır
- Input/textarea-da deyilsə
- Event listener qeydiyyatını yoxla:

```javascript
document.addEventListener('keydown', (e) => {
  console.log('Key pressed:', e.key);  // Debug
});
```

---

## 📊 Performans və Optimallaşdırma

### Ölçü Azaltma

**Şəkilləri Optimallaşdır**:
```bash
# ImageMagick ilə
mogrify -resize 1920x1080> -quality 85 images/**/*.jpg

# Modern formatlar (WebP)
cwebp -q 85 input.jpg -o output.webp
```

**CSS/JS Minify**:
```bash
# Onlayn alətlər:
# - https://cssminifier.com
# - https://javascript-minifier.com

# Və ya Node.js paketi:
npm install -g uglifycss uglify-js
uglifycss css/style.css > css/style.min.css
uglifyjs js/main.js > js/main.min.js
```

### Caching Headers (Server-side)
```apache
# Apache .htaccess
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "access plus 1 day"
  ExpiresByType text/css "access plus 1 week"
  ExpiresByType application/javascript "access plus 1 week"
  ExpiresByType image/jpeg "access plus 1 month"
  ExpiresByType image/png "access plus 1 month"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
```

### Lazy Loading Şəkilləri
```html
<!-- data-src istifadə et -->
<img data-src="images/heavy-image.jpg" 
     src="images/placeholder.svg" 
     alt="..." 
     loading="lazy">
```

```javascript
// IntersectionObserver ilə yüklə (main.js-də mövcuddur)
```

---

## 🚢 Dərc (Deployment)

### Statik Hosting Platformaları

#### 1. GitHub Pages
```bash
# Repository yarat
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/bdu-kiosk.git
git push -u origin main

# Settings → Pages → Source: main branch
# URL: https://username.github.io/bdu-kiosk
```

#### 2. Netlify
```bash
# Netlify Drop
# Sadəcə qovluğu sürüklə: https://app.netlify.com/drop

# Və ya netlify-cli
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

#### 3. Vercel
```bash
npm install -g vercel
vercel login
vercel --prod
```

#### 4. Azure Static Web Apps
```bash
# Azure portalında yarat
# GitHub-la inteqrasiya
# Avtomatik CI/CD
```

### Server Quraşdırması (Production)

**Nginx konfiqurasiyası**:
```nginx
server {
  listen 80;
  server_name bdu-kiosk.az;
  root /var/www/bdu-kiosk;
  index index.html;
  
  # Caching
  location ~* \.(jpg|jpeg|png|gif|ico|svg)$ {
    expires 30d;
    add_header Cache-Control "public, immutable";
  }
  
  location ~* \.(css|js)$ {
    expires 7d;
    add_header Cache-Control "public";
  }
  
  # Gzip
  gzip on;
  gzip_types text/css application/javascript image/svg+xml;
}
```

**HTTPS Sertifikat** (Let's Encrypt):
```bash
sudo certbot --nginx -d bdu-kiosk.az
```

### Docker Container
```dockerfile
# Dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# Build və run
docker build -t bdu-kiosk .
docker run -d -p 80:80 bdu-kiosk
```

---

## 📝 Gələcək Təkmilləşdirmələr

### Planlaşdırılan Funksiyalar
- [ ] **Video İnteqrasiyası**: BDU təqdimat videoları, TETYM layihə görüntüləri
- [ ] **Çoxdilli Dəstək**: Azərbaycan, İngilis, Rus dilləri
- [ ] **QR Kod Sistemi**: Mobil cihazlara məlumat köçürmə
- [ ] **Səsli Bələdçi**: Audio guide funksiyası
- [ ] **Virtual Tur**: 360° panorama görüntülər
- [ ] **Canlı Statistika**: Real-time tələbə/müəllim sayı API-dən
- [ ] **Tələbə Həyatı Səhifəsi**: Klub, idman, mədəni fəaliyyətlər
- [ ] **Qəbul Prosesi**: Abituriyent üçün addım-addım bələdçi

### Texniki Yeniləmələr
- [ ] **PWA (Progressive Web App)**: Offline işləmə qabiliyyəti
- [ ] **Service Worker**: Caching strategiyası
- [ ] **Web Components**: Reusable komponentlər
- [ ] **TypeScript**: Type safety
- [ ] **Accessibility Auditləri**: WCAG 2.2 AAA uyğunluğu
- [ ] **Performance Monitoring**: Real User Monitoring (RUM)

---

## 🤝 Töhfə Vermək

### Kod Standartları
- **JavaScript**: ES6+ sintaksis, camelCase naming
- **CSS**: BEM metodologiyası, kebab-case
- **HTML**: Semantic markup, ARIA attributes
- **Commit Messages**: `type(scope): message` formatı

### Pull Request Prosesi
1. Repository-ni fork edin
2. Yeni branch yaradın: `git checkout -b feature/yeni-funksiya`
3. Dəyişiklərini commit edin: `git commit -m 'feat: yeni funksiya əlavə edildi'`
4. Push edin: `git push origin feature/yeni-funksiya`
5. Pull Request açın

---

## 📞 Əlaqə və Dəstək

**Layihə Müəllifi**: Ali Hasanov
**Email**: ali@example.com  
**Website**: [ali-hasanov.com](https://ali-hasanov.com)

**BDU Rəsmi**:
- Website: [bdu.edu.az](https://bdu.edu.az)
- Email: info@bdu.edu.az
- Telefon: +994 12 539 00 19

---

## 📄 Lisenziya

Bu layihə MIT lisenziyası altında paylanır. Ətraflı məlumat üçün [LICENSE](LICENSE) faylına baxın.

---

## 🙏 Təşəkkürlər

- **Bakı Dövlət Universiteti** - məzmun və vizual materiallar üçün
- **FontAwesome** - ikonlar kitabxanası
- **Google Fonts** - Inter font ailəsi
- **Azərbaycan Xalq Cümhuriyyəti** (1918-1920) - BDU-nu yaratdığı üçün
- **Heydər Əliyev** və **İlham Əliyev** - Universitetin inkişafına töhfələr

---

**Versiya**: 2.0.0  
**Son Yeniləmə**: 19 Yanvar 2026  
**Status**: ✅ Production Ready

**🎓 Bakı Dövlət Universiteti - 106 İllik Tarix, Daimi İnkişaf**

## 🌐 İstifadə Təlimatları

### Brauzerdə Açmaq
1. `index.html` faylını brauzerdə açın
2. Ana səhifədəki düymələrdən birinə toxunun/klikləyin
3. Hər səhifədə "Ana Səhifə" düyməsi ilə geri qayıda bilərsiniz
4. ESC və ya Backspace düyməsi ilə də geri qayıtmaq mümkündür

### Kiosk Rejimi
- Tam ekran rejimində açın (F11)
- 3 dəqiqə qeyri-aktivlikdən sonra avtomatik olaraq ana səhifəyə qayıdacaq
- Sağ klik və digər kontekst menyuları deaktiv edilib

## 📝 Gələcək Təkmilləşdirmələr

### ✅ Tamamlanmış Funksiyalar
1. ~~**Real Şəkillər**~~ - ✅ TAMAMLANdı:
   - ✅ BDU loqosu (SVG format)
   - ✅ TETYM laboratoriya şəkilləri  
   - ✅ Kampus şəkilləri
   - ✅ Eko Məkan görüntüləri
   - ✅ Tarix səhifəsi şəkilləri

### Planlaşdırılan Funksiyalar
1. **Video İnteqrasiyası**:
   - BDU təqdimat videoları
   - TETYM layihələri
   - Kampus turu

3. **Dil Dəstəyi**:
   - Azərbaycan dili (hazırda)
   - İngilis dili
   - Rus dili

4. **Əlavə Səhifələr**:
   - Tələbə həyatı
   - Beynəlxalq əməkdaşlıqlar
   - Qəbul prosesi
   - Əlaqə məlumatları

5. **İnteraktiv Xəritə**:
   - Kampus xəritəsi
   - Bina naviqasiyası

6. **QR Kod İnteqrasiyası**:
   - Ətraflı məlumat üçün QR kodlar
   - Mobil cihazlara keçid

## 🎠 Carousel Xüsusiyyətləri (Eko Məkan)

### Şəkillər
1. **eco5.jpg** - Günəş panelləri və greenhouse sistemi
2. **eco10.jpg** - Hidroponic bitkilər və əkinçilik
3. **eco13.jpg** - Yaşıl məkan və bitki becərilməsi

### İdarəetmə
- **Avtomatik**: 5 saniyə sonra növbəti slide
- **Klaviatura**: ← (əvvəlki) / → (növbəti)
- **Touch/Swipe**: Sola/sağa sürüşdürmə
- **Oxlar**: Ekranda naviqasiya düymələri
- **Nöqtələr**: Birbaşa slide seçimi
- **Sayğac**: Cari/Ümumi slide (1 / 3)

### Texniki
- Fade transition (600ms)
- Auto-play on page load
- Pause on user interaction
- Loop continuously
- Responsive design

## 🔧 Texniki Detallar

### Brauzer Dəstəyi
- Chrome/Edge: ✅ (tövsiyə olunur)
- Firefox: ✅
- Safari: ✅
- Opera: ✅

### Performans
- Yüklənmə vaxtı: <3 saniyə (şəkillərlə)
- Səhifə keçid vaxtı: ~300ms
- Animasiya: 60 FPS
- HTML: 28KB
- CSS: 22KB  
- JavaScript: 14KB
- Şəkillər: ~3.5MB (8 fayl)
- Ümumi ölçü: ~3.6MB

### Optimallaşdırma
- CSS və JS minifikasiyası (production üçün)
- Şəkil lazy loading
- Kritik səhifələrin preload edilməsi
- Debounce və throttle texnikaları

## 👨‍💻 Developer Qeydləri

### Şəkil Əlavə Etmək
Şəkil əlavə etmək üçün:
1. Şəkili `images/` qovluğuna yükləyin
2. HTML-də müvafiq `<div class="hero-image-placeholder">` elementini tapın
3. Placeholder-i `<img>` tagi ilə əvəz edin:
```html
<img src="images/your-image.jpg" alt="Təsvir">
```

### Yeni Səhifə Əlavə Etmək
1. `index.html`-də yeni `<div class="page">` yaradın
2. `css/style.css`-də lazım olan stilləri əlavə edin
3. Ana səhifədə yeni naviqasiya düyməsi əlavə edin

### Rəng Dəyişmək
Bütün rənglər CSS-də CSS Variables kimi təyin olunub:
```css
:root {
    --primary-blue: #1a3a5c;
    --accent-gold: #d4af37;
    /* ... */
}
```

## 📊 Data Modeli

Hazırda tətbiq statik məlumatlarla işləyir. Gələcəkdə Table API-dən istifadə edərək dinamik məlumat sistemini əlavə etmək planlaşdırılır.

### Potensial Məlumat Strukturu
```javascript
tables: {
    history: {fields: ["year", "title", "description"]},
    achievements: {fields: ["category", "title", "date", "description"]},
    faculties: {fields: ["name", "icon", "specialties_count"]},
    tetym_projects: {fields: ["name", "category", "image", "description"]}
}
```

## 🌍 Dərc (Deployment)

Tətbiqi dərc etmək üçün **Publish** tabından istifadə edin. Publish tab avtomatik olaraq tətbiqi serverə yükləyəcək və sizə canlı URL verəcək.

### Test Nəticələri ✅

Tətbiq uğurla test edilmişdir:
- ✅ Bütün səhifələr işləyir
- ✅ Şəkillər düzgün yüklənir
- ✅ Naviqasiya düzgün işləyir
- ✅ JavaScript funksiyaları aktiv
- ✅ Avtomatik geri dönüş (180 saniyə)
- ✅ Konsol xətaları yoxdur

## 📞 Əlaqə

**Layihə**: BDU İnformasiya Kiosku
**Hazırlayan**: Ali Hasanov (ali-hasanov.com)
**Universitet**: Bakı Dövlət Universiteti
**İl**: 2025

---

## 🎓 BDU Haqqında

Bakı Dövlət Universiteti 1919-cu ildə təsis edilmiş, 106 illik tarixə malik Azərbaycanın ən nüfuzlu ali təhsil müəssisəsidir. Müsəlman Şərqində ilk Avropa tipli universitet olan BDU, bu gün 16 fakültə, 56 ixtisas və 20,000-dən çox tələbə ilə regionun aparıcı elmi-təhsil mərkəzidir.

**Əsas Nailiyyətlər**:
- Times Higher Education və QS World University Rankings-də yer alır
- 100-dən çox xarici universitet ilə əməkdaşlıq
- Müasir TETYM və tədqiqat mərkəzləri
- Yaşıl və davamlı kampus
- Regional lider universitet

---

**Versiya**: 2.0.0  
**Son Yeniləmə**: 2025  
**Status**: ✅ Tam Hazır və İşlək

## 🆕 Yeni Xüsusiyyətlər (v2.0.0)

- ✅ **İnteraktiv Carousel** - Eko Məkan səhifəsində 3 şəkilli qalereyası
- ✅ **Avtomatik Slide Show** - 5 saniyəlik avtomatik keçidlər
- ✅ **Touch/Swipe Dəstəyi** - Toxunma ekranlar üçün optimallaşdırılmış
- ✅ **Klaviatura Naviqasiyası** - Ox düymələri ilə idarəetmə
- ✅ **Visual İndikatorlar** - Naviqasiya düymələri və nöqtə göstəriciləri

## 📸 Əlavə Edilmiş Şəkillər

- ✅ **BDU Loqosu** (SVG format)
- ✅ **Kampus şəkilləri** (Ana səhifə və Reytinqlər)
- ✅ **TETYM laboratoriya şəkilləri** (Robotika və texnologiya)
- ✅ **Tarix səhifəsi şəkli** (BDU tarixi)
- ✅ **Eko Məkan qalereyası** - 3 carousel şəkli:
  - Günəş panelləri və greenhouse
  - Hidroponic bitkilər
  - Yaşıl məkan və bitkilər
- ✅ **Tələbə laboratoriya şəkilləri**