document.addEventListener("DOMContentLoaded", function () {

    // عناصر الصفحة
    const container = document.querySelector(".container");
    const links = document.querySelectorAll(".social-link");
    const footer = document.querySelector("footer");

    // ظهور الصفحة
    if (container) {
        container.style.opacity = "0";
        container.style.transform = "translateY(20px)";
        container.style.transition = "all 0.8s ease";

        setTimeout(() => {
            container.style.opacity = "1";
            container.style.transform = "translateY(0)";
        }, 150);
    }

    // تأثير الضغط على الروابط
    links.forEach(link => {
        link.addEventListener("click", function () {
            this.style.transform = "scale(0.96)";

            setTimeout(() => {
                this.style.transform = "";
            }, 200);
        });
    });

    // تحديث السنة تلقائياً
    if (footer) {
        footer.innerHTML = `
            جميع الحقوق محفوظة © ${new Date().getFullYear()}
            <br>
            <strong>أبو جاد ستور</strong>
        `;
    }

    // إنشاء زر المشاركة
    const shareButton = document.createElement("button");

    shareButton.textContent = "مشاركة المتجر";
    shareButton.className = "share-button";

    document.querySelector(".container").appendChild(shareButton);

    shareButton.addEventListener("click", async function () {

        const storeData = {
            title: "أبو جاد ستور",
            text: "زوروا الصفحة الرسمية لأبو جاد ستور ❤️",
            url: window.location.href
        };

        if (navigator.share) {
            try {
                await navigator.share(storeData);
            } catch (error) {
                console.log("تم إلغاء المشاركة");
            }
        } else {
            try {
                await navigator.clipboard.writeText(window.location.href);
                shareButton.textContent = "تم نسخ رابط المتجر ✓";

                setTimeout(() => {
                    shareButton.textContent = "مشاركة المتجر";
                }, 2000);
            } catch (error) {
                alert("انسخ رابط الموقع من المتصفح");
            }
        }

    });

});
