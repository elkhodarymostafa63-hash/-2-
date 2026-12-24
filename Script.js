document.addEventListener("DOMContentLoaded", function () {

    // تحديث السنة تلقائياً
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // حركة ظهور الموقع
    const container = document.querySelector(".container");

    if (container) {
        container.classList.add("loaded");
    }

    // تأثير الضغط على الروابط
    const links = document.querySelectorAll(".social-link");

    links.forEach(function (link) {

        link.addEventListener("click", function () {
            this.style.opacity = "0.7";

            setTimeout(() => {
                this.style.opacity = "1";
            }, 200);
        });

    });

});
