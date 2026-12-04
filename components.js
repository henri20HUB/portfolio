document.addEventListener("DOMContentLoaded", () => {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    const navItems = [
        { href: "index.html", en: "Home", de: "Start" },
        { href: "experience.html", en: "Experience", de: "Werdegang" },
        { href: "projects.html", en: "Projects", de: "Projekte" },
        { href: "future.html", en: "Trajectory", de: "Ausblick" },
        { href: "contact.html", en: "Contact", de: "Kontakt" }
    ];

    const renderNavLinks = (isMobile = false) => {
        return navItems.map(item => {
            const isActive = currentPath === item.href || (currentPath === "" && item.href === "index.html");
            if (isMobile) {
                return `
                    <a href="${item.href}" class="block px-3 py-2.5 rounded text-sm font-medium transition-colors ${
                        isActive
                            ? "bg-cardBg text-white border-l-2 border-signalOrange"
                            : "text-textMuted hover:text-white hover:bg-cardBg"
                    }">
                        <span class="lang-en">${item.en}</span>
                        <span class="lang-de">${item.de}</span>
                    </a>
                `;
            }
            return `
                <a href="${item.href}" class="relative py-1 text-sm font-medium transition-colors ${
                    isActive
                        ? "text-white after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[19px] after:h-[2px] after:bg-signalOrange"
                        : "text-textMuted hover:text-white"
                }">
                    <span class="lang-en">${item.en}</span>
                    <span class="lang-de">${item.de}</span>
                </a>
            `;
        }).join("");
    };

    const navbarEl = document.getElementById("navbar");
    if (navbarEl) {
        navbarEl.innerHTML = `
            <header class="sticky top-0 z-50 bg-darkBg/95 backdrop-blur-sm border-b border-borderSubtle">
                <div class="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    
                    <!-- Brand Monogram + Name -->
                    <a href="index.html" class="flex items-center gap-3 group">
                        <span class="w-7 h-7 rounded bg-cardBg border border-borderSubtle group-hover:border-signalOrange transition-colors flex items-center justify-center font-mono text-xs font-bold text-white relative">
                            <span class="w-1.5 h-1.5 bg-signalOrange absolute top-1 left-1"></span>
                            HW
                        </span>
                        <span class="font-semibold text-sm tracking-tight text-white">Henri Withöft</span>
                    </a>

                    <!-- Desktop Navigation -->
                    <nav class="hidden md:flex items-center gap-7">
                        ${renderNavLinks(false)}
                    </nav>

                    <!-- Controls: Language Toggle + Mobile Menu Button -->
                    <div class="flex items-center gap-2.5">
                        <button id="lang-toggle-btn" title="Switch Language (Shift + L)" class="px-2.5 py-1.5 rounded bg-cardBg hover:bg-surfaceHover border border-borderSubtle hover:border-borderStrong text-xs font-mono text-[#F4F5F7] transition-colors flex items-center gap-1.5 cursor-pointer">
                            <span class="text-signalOrange font-semibold">EN</span>
                            <span class="text-textMuted">/</span>
                            <span class="text-textMuted">DE</span>
                        </button>

                        <button id="mobile-menu-btn" aria-label="Toggle Menu" class="md:hidden p-2 rounded bg-cardBg border border-borderSubtle text-textMuted hover:text-white">
                            <i class="fas fa-bars text-sm"></i>
                        </button>
                    </div>
                </div>

                <!-- Mobile Navigation Drawer -->
                <div id="mobile-menu" class="hidden md:hidden border-t border-borderSubtle bg-darkBg px-6 py-4 space-y-1">
                    ${renderNavLinks(true)}
                </div>
            </header>
        `;
    }

    const footerEl = document.getElementById("footer");
    if (footerEl) {
        footerEl.innerHTML = `
            <footer class="border-t border-borderSubtle bg-darkBg mt-20">
                <div class="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-textMuted">
                    <div class="flex flex-wrap items-center gap-3">
                        <span class="text-white font-semibold">HENRI WITHÖFT</span>
                        <span>·</span>
                        <span>DÜSSELDORF, DE</span>
                        <span>·</span>
                        <span class="hidden sm:inline">SHIFT + L TO SWITCH LANGUAGE</span>
                    </div>
                    <div class="flex items-center gap-5">
                        <a href="https://github.com/henri20HUB" target="_blank" rel="noopener noreferrer" class="hover:text-signalOrange transition-colors">GITHUB</a>
                        <a href="assets/Henri_Withoft_CV.pdf" target="_blank" rel="noopener noreferrer" class="hover:text-signalOrange transition-colors">CV (PDF)</a>
                        <a href="contact.html" class="hover:text-signalOrange transition-colors">CONTACT</a>
                    </div>
                </div>
            </footer>
        `;
    }

    // Language State Management
    const htmlEl = document.documentElement;
    const langBtn = document.getElementById("lang-toggle-btn");

    const applyLanguage = (lang) => {
        if (lang === "de") {
            htmlEl.classList.remove("lang-en-active");
            htmlEl.classList.add("lang-de-active");
            htmlEl.setAttribute("lang", "de");
            if (langBtn) {
                langBtn.innerHTML = `<span class="text-textMuted">EN</span><span class="text-textMuted">/</span><span class="text-signalOrange font-semibold">DE</span>`;
            }
        } else {
            htmlEl.classList.remove("lang-de-active");
            htmlEl.classList.add("lang-en-active");
            htmlEl.setAttribute("lang", "en");
            if (langBtn) {
                langBtn.innerHTML = `<span class="text-signalOrange font-semibold">EN</span><span class="text-textMuted">/</span><span class="text-textMuted">DE</span>`;
            }
        }
        localStorage.setItem("portfolio_lang", lang);
    };

    const savedLang = localStorage.getItem("portfolio_lang") || "en";
    applyLanguage(savedLang);

    const toggleLanguage = () => {
        const isDe = htmlEl.classList.contains("lang-de-active");
        applyLanguage(isDe ? "en" : "de");
    };

    if (langBtn) {
        langBtn.addEventListener("click", toggleLanguage);
    }

    document.addEventListener("keydown", (e) => {
        if (e.shiftKey && (e.key === "L" || e.key === "l") && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
            e.preventDefault();
            toggleLanguage();
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("hidden");
        });
    }
});
