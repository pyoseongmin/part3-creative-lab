/* ====================================================
   Seongmin Pyo Portfolio — "Systematic & Clean" Script
   - Grid & Typography 중심 구조로 파티클 제거
   - 단순하고 세련된 Intersection Observer 스크롤
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ===== 커스텀 커서 (데스크톱 전용) =====
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    
    // 모바일에서는 커스텀 커서 비활성화
    const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;
    
    if (!isMobile && cursorDot && cursorOutline) {
        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;

        // 마우스 좌표 업데이트
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            // 도트는 즉시 이동
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });

        // 아웃라인은 부드럽게 따라오도록 (lerp)
        function animateOutline() {
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;
            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
            requestAnimationFrame(animateOutline);
        }
        animateOutline();

        // 호버 대상 요소 설정
        const hoverTargets = document.querySelectorAll('a, button, .btn-primary, .btn-solid, .btn-outline, .project-row, .grid-card, .contact-card');
        
        hoverTargets.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('is-hover');
                cursorOutline.classList.add('is-hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('is-hover');
                cursorOutline.classList.remove('is-hover');
            });
        });
    } else {
        // 모바일: 커서 요소 숨기기 & 기본 커서 복원
        if (cursorDot) cursorDot.style.display = 'none';
        if (cursorOutline) cursorOutline.style.display = 'none';
        document.body.style.cursor = 'auto';
    }

    // ===== 스크롤 등장 애니메이션 (Intersection Observer) =====
    const revealElements = document.querySelectorAll('.reveal-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1,
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // 한 번 등장하면 다시 숨기지 않음
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ===== 헤더 스크롤 상태 변경 =====
    const header = document.getElementById('site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }, { passive: true });

    // ===== 부드러운 스크롤 네비게이션 =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                // 헤더 높이만큼 오프셋 적용
                const headerHeight = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== 모바일 햄버거 메뉴 (간단 토글 구현) =====
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            if (mainNav.style.display === 'flex') {
                mainNav.style.display = 'none';
            } else {
                mainNav.style.display = 'flex';
                mainNav.style.flexDirection = 'column';
                mainNav.style.position = 'absolute';
                mainNav.style.top = '100%';
                mainNav.style.left = '0';
                mainNav.style.width = '100%';
                mainNav.style.backgroundColor = 'rgba(255,255,255,0.98)';
                mainNav.style.padding = '2rem';
                mainNav.style.borderBottom = '1px solid var(--border-color)';
            }
        });

        // 네비게이션 링크 클릭 시 모바일 메뉴 닫기
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    mainNav.style.display = 'none';
                }
            });
        });
        
        // 화면 리사이즈 시 모바일 메뉴 초기화
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                mainNav.style.display = 'flex';
                mainNav.style.flexDirection = 'row';
                mainNav.style.position = 'static';
                mainNav.style.padding = '0';
                mainNav.style.borderBottom = 'none';
            } else {
                mainNav.style.display = 'none';
            }
        }, { passive: true });
    }
});
