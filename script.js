// ========== 导航滚动效果 ==========
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// ========== 移动端菜单切换 ==========
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
});

// 点击导航链接关闭菜单
document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
    });
});

// ========== 导航链接高亮 ==========
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// ========== 打字机效果 ==========
const typewriter = document.querySelector(".typewriter");
if (typewriter) {
    const text = typewriter.getAttribute("data-text");
    let index = 0;
    let isDeleting = false;
    let isPaused = false;

    function type() {
        const currentText = typewriter.textContent;

        if (!isDeleting && !isPaused) {
            // 正在打字
            if (index < text.length) {
                typewriter.textContent = text.substring(0, index + 1);
                index++;
                setTimeout(type, 80 + Math.random() * 40);
            } else {
                // 打完，暂停一下再删除
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    isDeleting = true;
                    type();
                }, 3000);
            }
        } else if (isDeleting && !isPaused) {
            // 正在删除
            if (index > 0) {
                typewriter.textContent = text.substring(0, index - 1);
                index--;
                setTimeout(type, 40 + Math.random() * 20);
            } else {
                // 删完，暂停一下再重新打
                isDeleting = false;
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    type();
                }, 1000);
            }
        }
    }

    // 初始延迟后开始
    setTimeout(type, 500);
}

// ========== 数字递增动画 ==========
function animateNumbers() {
    const statNumbers = document.querySelectorAll(".stat-number[data-target]");
    statNumbers.forEach((el) => {
        const target = parseInt(el.getAttribute("data-target"));
        const duration = 2000;
        const start = performance.now();
        const initialValue = parseInt(el.textContent) || 0;

        function update(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            // easeOutExpo
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = Math.floor(initialValue + (target - initialValue) * eased);
            el.textContent = current + "+";

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    });
}

// ========== 技能条动画 ==========
function animateSkillBars() {
    const skillFills = document.querySelectorAll(".skill-fill");
    skillFills.forEach((fill) => {
        fill.classList.add("animate");
    });
}

// ========== 滚动显示动画 ==========
const revealElements = document.querySelectorAll(
    ".about-content, .works-grid, .skills-grid, .contact-form, .stat, .skill-category"
);
revealElements.forEach((el) => el.classList.add("reveal"));

function checkReveal() {
    const windowHeight = window.innerHeight;
    revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight * 0.85) {
            el.classList.add("visible");

            // 触发内部动画
            if (el.querySelector(".stat-number[data-target]")) {
                animateNumbers();
            }
            if (el.querySelector(".skill-fill")) {
                animateSkillBars();
            }
        }
    });
}

window.addEventListener("scroll", checkReveal);
// 初始检查
setTimeout(checkReveal, 300);

// ========== 作品筛选 ==========
const filterBtns = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        // 更新按钮状态
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");

        // 筛选卡片
        workCards.forEach((card) => {
            card.classList.remove("hidden");
            if (filter === "all") return;
            if (card.getAttribute("data-category") !== filter) {
                card.classList.add("hidden");
            }
        });
    });
});

// ========== 联系表单 ==========
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector("button[type='submit']");
    const originalText = btn.querySelector("span").textContent;
    btn.querySelector("span").textContent = "发送中...";
    btn.disabled = true;

    // 模拟发送
    setTimeout(() => {
        showToast("消息已发送！感谢您的联系 ✨");
        contactForm.reset();
        btn.querySelector("span").textContent = originalText;
        btn.disabled = false;
    }, 1500);
});

// ========== Toast 提示 ==========
function showToast(message) {
    const existingToast = document.querySelector(".toast");
    if (existingToast) existingToast.remove();

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add("show");
    });

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// ========== 平滑锚点滚动偏移 ==========
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            const offset = 80;
            const position = target.offsetTop - offset;
            window.scrollTo({
                top: position,
                behavior: "smooth",
            });
        }
    });
});
