// ========================================
// موقع شركة الطيران ✈️
// ملف JavaScript الرئيسي
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("JavaScript يعمل بنجاح ✈️");


    // ========================================
    // 1 - رسالة ترحيب
    // ========================================

    console.log("مرحباً بكم في موقع شركة الطيران");


    // ========================================
    // 2 - زر القائمة في الهاتف
    // ========================================

    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector("nav");

    if (menuButton && nav) {

        menuButton.addEventListener("click", function () {

            nav.classList.toggle("active");

        });

    }


    // ========================================
    // 3 - تحديد الصفحة الحالية
    // ========================================

    const links = document.querySelectorAll("nav a");

    links.forEach(function (link) {

        if (link.href === window.location.href) {

            link.classList.add("active");

        }

    });


    // ========================================
    // 4 - زر الرجوع لأعلى
    // ========================================

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";

    topButton.id = "backToTop";

    topButton.title = "العودة إلى أعلى الصفحة";

    document.body.appendChild(topButton);


    topButton.style.position = "fixed";
    topButton.style.bottom = "20px";
    topButton.style.right = "20px";
    topButton.style.width = "45px";
    topButton.style.height = "45px";
    topButton.style.border = "none";
    topButton.style.borderRadius = "50%";
    topButton.style.cursor = "pointer";
    topButton.style.fontSize = "22px";
    topButton.style.display = "none";
    topButton.style.zIndex = "9999";


    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            topButton.style.display = "block";

        } else {

            topButton.style.display = "none";

        }

    });


    topButton.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });


    // ========================================
    // 5 - نموذج حجز الرحلات
    // ========================================

    const bookingForm = document.querySelector("#bookingForm");


    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();


            const from = document.querySelector("#from");

            const to = document.querySelector("#to");

            const date = document.querySelector("#date");

            const passengers = document.querySelector("#passengers");


            if (!from || !to || !date || !passengers) {

                alert("تأكدي من وجود جميع بيانات الحجز.");

                return;

            }


            if (

                from.value.trim() === "" ||

                to.value.trim() === "" ||

                date.value === "" ||

                passengers.value === ""

            ) {

                alert("من فضلك املئي جميع بيانات الحجز ✈️");

                return;

            }


            if (

                from.value.trim().toLowerCase() ===

                to.value.trim().toLowerCase()

            ) {

                alert("مدينة المغادرة والوصول يجب أن تكونا مختلفتين.");

                return;

            }


            alert(

                "تم إرسال طلب الحجز بنجاح ✈️\n\n" +

                "من: " + from.value + "\n" +

                "إلى: " + to.value + "\n" +

                "التاريخ: " + date.value + "\n" +

                "عدد المسافرين: " + passengers.value

            );


            bookingForm.reset();

        });

    }


    // ========================================
    // 6 - نموذج التواصل
    // ========================================

    const contactForm = document.querySelector("#contactForm");


    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();


            const name = document.querySelector("#name");

            const email = document.querySelector("#email");

            const message = document.querySelector("#message");


            if (!name || !email || !message) {

                alert("تأكدي من وجود بيانات التواصل.");

                return;

            }


            if (

                name.value.trim() === "" ||

                email.value.trim() === "" ||

                message.value.trim() === ""

            ) {

                alert("من فضلك املئي جميع البيانات.");

                return;

            }


            alert(

                "شكرًا لك " +

                name.value +

                " ❤️\n\nتم إرسال رسالتك بنجاح."

            );


            contactForm.reset();

        });

    }


    // ========================================
    // 7 - البحث عن الرحلات
    // ========================================

    const flightSearchForm =
        document.querySelector("#flightSearchForm");


    if (flightSearchForm) {

        flightSearchForm.addEventListener("submit", function (event) {

            event.preventDefault();


            const destination =
                document.querySelector("#destination");

            const flightDate =
                document.querySelector("#flightDate");


            if (!destination || !flightDate) {

                alert("بيانات البحث غير موجودة.");

                return;

            }


            if (

                destination.value.trim() === "" ||

                flightDate.value === ""

            ) {

                alert("من فضلك اختاري الوجهة والتاريخ.");

                return;

            }


            alert(

                "جاري البحث عن الرحلات إلى " +

                destination.value +

                " ✈️"

            );

        });

    }


    // ========================================
    // 8 - تسجيل الدخول
    // ========================================

    const loginForm =
        document.querySelector("#loginForm");


    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();


            const email =
                document.querySelector("#loginEmail");

            const password =
                document.querySelector("#loginPassword");


            if (!email || !password) {

                alert("بيانات تسجيل الدخول غير مكتملة.");

                return;

            }


            if (

                email.value.trim() === "" ||

                password.value.trim() === ""

            ) {

                alert("من فضلك أدخلي البريد الإلكتروني وكلمة المرور.");

                return;

            }


            alert("تم تسجيل الدخول بنجاح ✈️");

        });

    }


    // ========================================
    // 9 - إنشاء حساب جديد
    // ========================================

    const registerForm =
        document.querySelector("#registerForm");


    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();


            const name =
                document.querySelector("#registerName");

            const email =
                document.querySelector("#registerEmail");

            const password =
                document.querySelector("#registerPassword");

            const confirmPassword =
                document.querySelector("#confirmPassword");


            if (

                !name ||

                !email ||

                !password ||

                !confirmPassword

            ) {

                alert("تأكدي من وجود جميع بيانات التسجيل.");

                return;

            }


            if (

                name.value.trim() === "" ||

                email.value.trim() === "" ||

                password.value.trim() === "" ||

                confirmPassword.value.trim() === ""

            ) {

                alert("من فضلك املئي جميع البيانات.");

                return;

            }


            if (password.value !== confirmPassword.value) {

                alert("كلمتا المرور غير متطابقتين ❌");

                return;

            }


            if (password.value.length < 6) {

                alert("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");

                return;

            }


            alert("تم إنشاء الحساب بنجاح 🎉");


            registerForm.reset();

        });

    }


    // ========================================
    // 10 - تأثير بسيط على الصور
    // ========================================

    const images = document.querySelectorAll("img");


    images.forEach(function (image) {

        image.addEventListener("mouseenter", function () {

            image.style.transform = "scale(1.03)";

            image.style.transition = "0.3s";

        });


        image.addEventListener("mouseleave", function () {

            image.style.transform = "scale(1)";

        });

    });


});