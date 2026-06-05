document.addEventListener('DOMContentLoaded', () => {
    
    // 1. تفعيل قائمة الهامبرغر في الهواتف
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // 7. إغلاق القائمة عند الضغط على رابط
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // ==========================================
    // 2. منطق النافذة المنبثقة للخدمات (Modal)
    // ==========================================
    
    const servicesData = {
        consulting: {
            title: "استشارة أعمال استراتيجية",
            fullDesc: "تتضمن هذه الجلسة تحليلاً شاملاً لنموذج عملك الحالي، تحديد نقاط القوة والضعف (SWOT Analysis)، ووضع خطة عمل استراتيجية واضحة وقابلة للتنفيذ للـ 6 أشهر القادمة مع خبير معتمد.",
            duration: "60 دقيقة",
            price: "150 د.أ",
            includes: ["تقرير مكتوب ملخص للجلسة", "متابعة عبر البريد الإلكتروني لمدة أسبوع", "قوالب خطط عمل جاهزة للاستخدام"]
        },
        workshop: {
            title: "ورشة عمل: أساسيات تطوير الويب",
            fullDesc: "ورشة عمل تفاعلية وعملية مصممة للمبتدئين. ستتعلم كيفية بناء هيكل صفحات الويب وتنسيقها بشكل احترافي ومتجاوب مع جميع الشاشات من الصفر.",
            duration: "4 ساعات (يوم واحد)",
            price: "300 د.أ",
            includes: ["ملف تدريبي شامل (PDF)", "شهادة حضور معتمدة", "دعم فني لمدة شهر بعد الورشة", "مشاريع عملية تطبيقية"]
        },
        maintenance: {
            title: "فحص وصيانة تقنية شاملة",
            fullDesc: "خدمة ميدانية أو عن بُعد لفحص البنية التحتية التقنية لمؤسستك. نقوم بفحص الأجهزة، الشبكات، والتراخيص البرمجية لضمان العمل بأعلى كفاءة وأمان.",
            duration: "حسب حجم المؤسسة",
            price: "200 د.أ",
            includes: ["تقرير فحص تقني مفصل", "إصلاح الأعطال البرمجية البسيطة فوراً", "توصيات لترقية الأجهزة أو البرامج"]
        },
        marketing: {
            title: "إدارة الحملات الإعلانية الرقمية",
            fullDesc: "نقوم بدراسة جمهورك المستهدف، تصميم الإعلانات، وإدارة ميزانيتك على منصات مثل Meta و Google Ads لضمان تحقيق أفضل عائد على الاستثمار (ROI).",
            duration: "مدة الحملة (أسبوع - شهر)",
            price: "500 د.أ",
            includes: ["دراسة منافسين مبسطة", "تصميم 3 إعلانات تجريبية", "تقرير أداء أسبوعي", "تحسين مستمر للإعلانات (A/B Testing)"]
        },
        digitalMarketing: {
            title: "استشارات تسويق إلكتروني",
            fullDesc: "نقدم لك استراتيجيات تسويقية مخصصة لزيادة مبيعاتك عبر الإنترنت باستخدام أحدث أدوات التسويق الرقمي.",
            duration: "90 دقيقة",
            price: "250 د.أ",
            includes: ["تحليل السوق والمنافسين", "خطة تسويقية مفصلة", "دعم فني لمدة أسبوع", "تقرير أداء شهري"]
        },
        appDevelopment: {
            title: "تصميم تطبيقات جوال",
            fullDesc: "نقوم بتصميم وتطوير تطبيقات جوال احترافية لأنظمة iOS و Android مع واجهة مستخدم سلسة وتجربة مستخدم مميزة.",
            duration: "2-4 أسابيع",
            price: "400 د.أ",
            includes: ["تصميم واجهة المستخدم", "تطوير التطبيق", "اختبار وتحسين الأداء", "دعم فني لمدة 3 أشهر"]
        }
    };

    window.openServiceModal = function(serviceId) {
        const data = servicesData[serviceId];
        if (!data) return;

        document.getElementById('modalTitle').textContent = data.title;
        document.getElementById('modalFullDesc').textContent = data.fullDesc;
        document.getElementById('modalDuration').textContent = data.duration;
        document.getElementById('modalPrice').textContent = data.price;

        const includesList = document.getElementById('modalIncludes');
        includesList.innerHTML = '';
        data.includes.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            includesList.appendChild(li);
        });

        document.getElementById('serviceModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    };

    window.closeServiceModal = function() {
        document.getElementById('serviceModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    window.onclick = function(event) {
        const modal = document.getElementById('serviceModal');
        if (event.target === modal) {
            closeServiceModal();
        }
    };

    // ==========================================
    // 3. نموذج حجز المواعيد (صفحة الحجز)
    // ==========================================
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        const dateInput = document.getElementById('date');
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const name = document.getElementById('name').value;
            
            const formMessage = document.getElementById('formMessage');
            
            // 5. تحقق من أن التاريخ ليس عطلة
            const selectedDate = new Date(date);
            const dayOfWeek = selectedDate.getDay();
            if (dayOfWeek === 0 || dayOfWeek === 6) {
                formMessage.textContent = 'عذراً، لا نقدم خدماتنا في عطلات نهاية الأسبوع.';
                formMessage.style.color = '#e74c3c';
                return;
            }

            // تحقق من أن الوقت ليس في الماضي
            if (date === today) {
                const now = new Date();
                const selectedTime = new Date(`${date}T${time}`);
                if (selectedTime <= now) {
                    formMessage.textContent = 'عذراً، لا يمكن حجز موعد في وقت مضى من اليوم الحالي.';
                    formMessage.style.color = '#e74c3c';
                    return;
                }
            }

            // 6. تأكيد الحجز (الخدمة محفوظة قبل reset)
            formMessage.textContent = `✅ تم استلام طلبك بنجاح يا ${name}!\nتفاصيل الحجز: ${service} بتاريخ ${date} الساعة ${time}.\nسنتواصل معك قريباً للتأكيد.`;
            formMessage.style.color = '#27ae60';
            formMessage.style.whiteSpace = 'pre-line';
            
            bookingForm.reset();
            
            setTimeout(() => {
                formMessage.textContent = '';
            }, 8000);
        });
    }

    // ==========================================
    // 4. نموذج الاتصال (صفحة اتصل بنا)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            
            const formMessage = document.getElementById('formMessage');
            formMessage.textContent = `شكراً لك ${firstName} ${lastName}! تم استلام رسالتك وسنتواصل معك قريباً.`;
            formMessage.style.color = '#27ae60';
            
            contactForm.reset();
            
            setTimeout(() => {
                formMessage.textContent = '';
            }, 5000);
        });
    }
});