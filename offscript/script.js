
const capabilityItems = document.querySelectorAll(".capability-item");
const capabilityPreviews = document.querySelectorAll(".capability-preview");

capabilityItems.forEach(item => {

    item.addEventListener("mouseenter", () => {

        const previewName = item.dataset.preview;

        capabilityPreviews.forEach(preview => {
            preview.classList.remove("active");
        });

        const activePreview = document.querySelector("." + previewName);

        if (activePreview) {
            activePreview.classList.add("active");
        }

    });

    item.addEventListener("mouseleave", () => {

        capabilityPreviews.forEach(preview => {
            preview.classList.remove("active");
        });

    });

});
