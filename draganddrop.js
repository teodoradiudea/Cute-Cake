const cherry = document.getElementById("wholecherry");
const cake = document.getElementById("cake");
const dropzones = document.querySelectorAll(".dropzone");
const notdropzone = document.querySelectorAll(".not-dropzone");

let droppedInCake = false;

cherry.addEventListener("dragstart", (e) => {
    droppedInCake = false;

    e.dataTransfer.effectAllowed = "move";

    setTimeout(() => {
        cherry.style.opacity = "0.7";
    }, 0);
});

cherry.addEventListener("dragend", () => {
    cherry.style.opacity = "1";
});

/* drop cake */

dropzones.forEach(zone => {

    zone.addEventListener("dragenter", (e) => {
        e.preventDefault();
        zone.classList.add("space");
    });

    zone.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    zone.addEventListener("dragleave", () => {
        zone.classList.remove("space");
    });

    zone.addEventListener("drop", (e) => {
        e.preventDefault();
        e.stopPropagation();

        droppedInCake = true;

        zone.classList.remove("space");

        cherry.style.position = "static";
        cake.insertBefore(cherry, zone);
    });

});

notdropzone.forEach(zone => {
    zone.addEventListener("dragenter", (e) => {
        e.preventDefault();
    });

    zone.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    zone.addEventListener("drop", (e) => {
        e.preventDefault();
        e.stopPropagation();
    });
});


/* global drop */

document.addEventListener("dragenter", (e) => {
    e.preventDefault();
});

document.addEventListener("dragover", (e) => {
    e.preventDefault();
});

document.addEventListener("drop", (e) => {
    e.preventDefault();

    if (!droppedInCake) {

        cherry.style.position = "absolute";

        cherry.style.left = (e.pageX - cherry.offsetWidth / 2) + "px";
        cherry.style.top = (e.pageY - cherry.offsetHeight / 2) + "px";

        document.body.appendChild(cherry);
    }

    droppedInCake = false;
});