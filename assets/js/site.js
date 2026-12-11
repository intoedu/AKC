/* ===== AKC · 공통 스크립트 (헤더/푸터 생성, 모바일 메뉴, 스크롤 효과) ===== */
(function () {
  'use strict';

  /* 메뉴 구조: 대메뉴 3개 + 세부메뉴 + 세부세부메뉴 (홈은 좌측 로고로 이동) */
  var MENU = [
    {
      name: '소개', href: 'about',
      children: [
        { name: 'AKC 소개', href: 'about' },
        { name: '캠프 대표 프로그램', href: 'about-program' }
      ]
    },
    {
      name: '캠프', href: 'camp-spirit',
      children: [
        {
          name: '영성 캠프', href: 'camp-spirit',
          children: [
            { name: '연합 캠프', href: 'camp-spirit-union' },
            { name: '청소년 캠프', href: 'camp-spirit-youth' },
            { name: '청년 캠프', href: 'camp-spirit-young' }
          ]
        },
        /* [숨김] 영역 캠프 - 다시 열 때 이 주석을 풀어주세요
        {
          name: '영역 캠프', href: 'camp-field',
          children: [
            { name: '수학 캠프', href: 'camp-field-math' },
            { name: '과학 캠프', href: 'camp-field-science' }
          ]
        }
        */
      ]
    },
    {
      name: '소식 · 안내', href: 'news',
      children: [
        { name: '공지 · 소식', href: 'news' },
        { name: '갤러리', href: 'gallery' },
        { name: '오시는 길', href: 'location' },
        { name: '자주 묻는 질문', href: 'faq' }
      ]
    }
  ];

  var CTA = { name: '신청 · 문의하기', href: 'contact' };

  /* 주소는 /about, /about.html, /, /index.html 어느 형태로 들어와도 같은 페이지로 봅니다 */
  function pageKey(path) {
    var last = (path.split('?')[0].split('#')[0].split('/').pop() || '').toLowerCase();
    last = last.replace(/\.html$/, '');
    return (last === '' || last === '.' || last === 'index') ? 'index' : last;
  }

  var here = pageKey(location.pathname);

  function isCur(item) {
    if (pageKey(item.href) === here) return true;
    return (item.children || []).some(isCur);
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  /* ---------- 데스크톱 GNB (전체 폭 메가 메뉴) ---------- */
  function megaCol(title, href, items) {
    return '<div class="mg-col">' +
      '<a class="mg-ttl" href="' + href + '">' + esc(title) + '</a>' +
      (items.length ? '<ul class="mg-list">' + items.map(function (d) {
        return '<li><a class="' + (pageKey(d.href) === here ? 'cur' : '') + '" href="' + d.href + '">' +
          esc(d.name) + '</a></li>';
      }).join('') + '</ul>' : '') +
      '</div>';
  }

  function gnbHTML() {
    return MENU.map(function (m) {
      var mega = '';
      if (m.children && m.children.length) {
        var hasDeep = m.children.some(function (c) { return c.children && c.children.length; });
        var cols = hasDeep
          /* 세부세부메뉴가 있으면 세부메뉴마다 한 칸씩 */
          ? m.children.map(function (c) { return megaCol(c.name, c.href, c.children || []); }).join('')
          /* 없으면 대메뉴 이름 아래에 한 칸으로 모아서 */
          : megaCol(m.name, m.href, m.children);
        mega = '<div class="mega"><div class="wrap"><div class="mg-inner">' + cols + '</div></div></div>';
      }
      return '<li class="' + (isCur(m) ? 'on' : '') + '"><a href="' + m.href + '">' + esc(m.name) + '</a>' + mega + '</li>';
    }).join('');
  }

  /* ---------- 모바일 메뉴 ---------- */
  function mnavHTML() {
    var html = '<ul>' + MENU.map(function (m) {
      var s = '';
      if (m.children) {
        s = '<ul class="m-sub">' + m.children.map(function (c) {
          var d = c.children ? '<ul class="m-sub">' + c.children.map(function (x) {
            return '<li><a href="' + x.href + '">' + esc(x.name) + '</a></li>';
          }).join('') + '</ul>' : '';
          return '<li><a href="' + c.href + '">' + esc(c.name) + '</a>' + d + '</li>';
        }).join('') + '</ul>';
      }
      return '<li><a href="' + m.href + '">' + esc(m.name) + '</a>' + s + '</li>';
    }).join('') + '</ul>';
    return html + '<a class="m-cta" href="' + CTA.href + '">' + esc(CTA.name) + '</a>';
  }

  var headerHTML =
    '<header class="hdr" id="hdr"><div class="wrap">' +
      '<a class="logo" href="./">' +
        '<span class="lt">' +
          '<span class="logo-mark"><img src="assets/img/logo-mark.png" alt="AKC" width="219" height="78"></span>' +
          '<small>ARISE KOREA CAMP</small>' +
        '</span>' +
      '</a>' +
      '<nav aria-label="주요 메뉴"><ul class="gnb">' + gnbHTML() + '</ul></nav>' +
      '<a class="hdr-cta" href="' + CTA.href + '">' + CTA.name + '</a>' +
      '<button class="burger" id="burger" aria-label="메뉴 열기" aria-expanded="false">' +
        '<span></span><span></span><span></span></button>' +
    '</div></header>' +
    '<div class="mnav" id="mnav">' + mnavHTML() + '</div>';

  var footerHTML =
    '<footer class="ftr"><div class="wrap">' +
      '<div class="ftr-top">' +
        '<div style="max-width:340px">' +
          '<div class="logo" style="margin-bottom:14px"><span class="lt">' +
          '<span class="logo-mark"><img src="assets/img/logo-mark.png" alt="AKC" width="219" height="78"></span>' +
          '<small>ARISE KOREA CAMP</small></span></div>' +
          '<p>캠프보다 캠프 이후가 더 뜨거운 캠프.<br>전국의 지역교회와 공동체가 함께 주도하는 연합 캠프입니다.</p>' +
        '</div>' +
        '<div><h4>바로가기</h4><ul>' +
          '<li><a href="about">AKC 소개</a></li>' +
          '<li><a href="about-program">캠프 대표 프로그램</a></li>' +
          '<li><a href="camp-spirit">영성 캠프</a></li>' +
          // [숨김] 영역 캠프
          // '<li><a href="camp-field">영역 캠프</a></li>' +
        '</ul></div>' +
        '<div><h4>안내</h4><ul>' +
          '<li><a href="news">공지 · 소식</a></li>' +
          '<li><a href="gallery">갤러리</a></li>' +
          '<li><a href="location">오시는 길</a></li>' +
          '<li><a href="faq">자주 묻는 질문</a></li>' +
        '</ul></div>' +
        '<div><h4>문의</h4><ul>' +
          '<li>대표 연락처 · <a href="tel:01029779586">010-2977-9586</a></li>' +
          '<li><a href="mailto:AriseKoreaCamp@gmail.com">AriseKoreaCamp@gmail.com</a></li>' +
          '<li><a href="https://www.instagram.com/arisekoreacamp" target="_blank" rel="noopener">Instagram @arisekoreacamp</a></li>' +
          '<li><a href="https://blog.naver.com/arisekoreacamp" target="_blank" rel="noopener">네이버 블로그 arisekoreacamp</a></li>' +
          '<li>캠프 장소 · 5차 천안 겟세마네기도원 / 6차 강화 엘벧엘 생명교회 (<a href="location">오시는 길</a>)</li>' +
          '<li><a href="contact">신청 · 문의하기</a></li>' +
        '</ul></div>' +
      '</div>' +
      /* 변동 안내 — 캠프 준비 과정에서 세부 내용이 계속 조정되므로 모든 페이지 하단에 표시 */
      '<p class="ftr-note">※ 캠프의 세부 일정 · 프로그램 · 강사진 · 장소는 준비 과정에서 바뀔 수 있습니다. ' +
        '바뀌는 내용은 <a href="news">공지 · 소식</a>, <a href="https://www.instagram.com/arisekoreacamp" target="_blank" rel="noopener">인스타그램(@arisekoreacamp)</a>, <a href="https://blog.naver.com/arisekoreacamp" target="_blank" rel="noopener">네이버 블로그</a>로 먼저 안내드립니다.</p>' +
      '<div class="ftr-bot"><span>&copy; ' + new Date().getFullYear() + ' AKC (Arise Korea Camp). All rights reserved.</span>' +
      '<span>대표 박지민</span></div>' +
    '</div></footer>';

  /* 휴대폰 하단 고정 신청 버튼 (신청 · 문의 페이지에서는 본문 버튼이 있으므로 빼고) */
  var mobileCtaHTML = '<div class="mobile-cta"><a href="' + CTA.href + '">캠프 신청하기 →</a></div>';

  function mount() {
    var h = document.getElementById('site-header');
    var f = document.getElementById('site-footer');
    if (h) h.outerHTML = headerHTML;
    if (f) {
      f.outerHTML = footerHTML + (here === pageKey(CTA.href) ? '' : mobileCtaHTML);
      if (here !== pageKey(CTA.href)) document.body.classList.add('has-mcta');
    }

    var burger = document.getElementById('burger');
    var mnav = document.getElementById('mnav');
    if (burger && mnav) {
      burger.addEventListener('click', function () {
        var open = mnav.classList.toggle('open');
        burger.classList.toggle('x', open);
        burger.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
      });
    }

    var hdr = document.getElementById('hdr');
    function onScroll() {
      if (hdr) hdr.classList.toggle('solid', window.scrollY > 20);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* 스크롤 등장 효과 */
    var items = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('in'); });
    }

    /* 하단 배경 사진은 화면 가까이 왔을 때 받기 */
    var lazyBg = document.querySelectorAll('.band.photo');
    if ('IntersectionObserver' in window) {
      var bgio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('bg-in'); bgio.unobserve(e.target); }
        });
      }, { rootMargin: '600px 0px' });
      lazyBg.forEach(function (el) { bgio.observe(el); });
    } else {
      lazyBg.forEach(function (el) { el.classList.add('bg-in'); });
    }

    /* 사진 크게 보기 - data-full 이 붙은 사진을 누르면 큰 사진을 띄웁니다 */
    var shots = document.querySelectorAll('figure[data-full]');
    if (shots.length) {
      var lb = document.createElement('div');
      lb.className = 'lightbox';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.setAttribute('aria-label', '사진 크게 보기');
      lb.innerHTML = '<button class="lightbox-close" type="button" aria-label="닫기">&times;</button>' +
        '<img alt=""><div class="lightbox-cap"></div>';
      document.body.appendChild(lb);
      var lbImg = lb.querySelector('img');
      var lbCap = lb.querySelector('.lightbox-cap');
      var lastFocus = null;
      var closeLb = function () {
        lb.classList.remove('open');
        lbImg.removeAttribute('src');
        document.body.style.overflow = '';
        if (lastFocus) lastFocus.focus();
      };
      lb.addEventListener('click', closeLb);
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && lb.classList.contains('open')) closeLb();
      });
      shots.forEach(function (fig) {
        fig.setAttribute('tabindex', '0');
        fig.setAttribute('role', 'button');
        var open = function () {
          if (fig.closest('.hscroll.moved')) return;
          var cap = fig.querySelector('figcaption');
          var img = fig.querySelector('img');
          lbImg.src = fig.getAttribute('data-full');
          lbImg.alt = img ? img.alt : '';
          lbCap.textContent = cap ? cap.textContent : '';
          lastFocus = fig;
          lb.classList.add('open');
          document.body.style.overflow = 'hidden';
          lb.querySelector('.lightbox-close').focus();
        };
        fig.addEventListener('click', open);
        fig.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
        });
      });
    }

    /* 가로 사진 띠 - 마우스로 끌어서 넘기기 (터치는 기본 스크롤 사용) */
    document.querySelectorAll('.hscroll').forEach(function (el) {
      var down = false, startX = 0, startLeft = 0;
      el.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse') return;
        down = true; startX = e.clientX; startLeft = el.scrollLeft;
        el.classList.remove('moved');
      });
      window.addEventListener('pointermove', function (e) {
        if (!down) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 5) el.classList.add('drag', 'moved');
        el.scrollLeft = startLeft - dx;
      });
      window.addEventListener('pointerup', function () {
        if (!down) return;
        down = false;
        el.classList.remove('drag');
        /* 끌기를 마친 직후의 클릭은 사진 열기로 치지 않습니다 */
        setTimeout(function () { el.classList.remove('moved'); }, 0);
      });
    });
  }

  /* 이 스크립트는 각 페이지 맨 아래에 있어 헤더·푸터 자리가 이미 있습니다.
     문서 로딩 완료를 기다리지 않고 바로 그려서 로고 · 메뉴가 늦게 뜨지 않게 합니다. */
  if (document.getElementById('site-header') || document.readyState !== 'loading') {
    mount();
  } else {
    document.addEventListener('DOMContentLoaded', mount);
  }
})();
