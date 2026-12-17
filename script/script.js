// Select the slider divider from the HTML using its ID
const slider = document.getElementById("slider");

// Select the AFTER design using its class name
const after = document.querySelector(".after");

// Select the main container holding both designs
const comparison = document.querySelector(".comparison");

// Track whether the user is currently dragging the slider
// false means the slider is not being dragged
let isDragging = false;


// FUNCTION TO MOVE THE SLIDER

function moveSlider(e) {

    // Get the position and dimensions of the comparison container
    const rect = comparison.getBoundingClientRect();

    // Calculate the mouse or finger position relative to the container
    // e.clientX gives the horizontal position on the screen
    // rect.left gives the left edge of our comparison container
    let position = e.clientX - rect.left;

    // Prevent the slider from moving outside the container
    // Math.max prevents values below 0
    // Math.min prevents values above the container's width
    position = Math.max(0, Math.min(position, rect.width));

    // Convert the slider's position into a percentage
    // Example: 50 means the slider is halfway across the container
    const percentage = (position / rect.width) * 100;

    // Move the vertical slider divider to the calculated percentage
    slider.style.left = `${percentage}%`;

    // Reveal or hide portions of the AFTER design
    // The percentage determines how much of its left side is hidden
    // As the slider moves right, more of the BEFORE design is revealed
    // As it moves left, more of the AFTER design is revealed
    after.style.clipPath = `inset(0 0 0 ${percentage}%)`;
}


// MOUSE EVENTS


// Detect when the user presses the mouse button on the slider
slider.addEventListener("mousedown", () => {

    // Set isDragging to true to indicate that dragging has started
    isDragging = true;

});


// Detect mouse movement anywhere on the document
document.addEventListener("mousemove", (e) => {

    // Only move the slider if the user is currently dragging
    if (isDragging) {

        // Call the moveSlider function and pass the mouse event
        moveSlider(e);

    }

});


// Detect when the user releases the mouse button
document.addEventListener("mouseup", () => {

    // Stop dragging
    isDragging = false;

});


// TOUCH EVENTS


// Detect when the user touches the slider on a touchscreen
slider.addEventListener("touchstart", () => {

    // Set isDragging to true when the user starts touching the slider
    isDragging = true;

});


// Detect finger movement on the screen
document.addEventListener("touchmove", (e) => {
    // Only move the slider if the user is currently dragging
    if (isDragging) {
        // e.touches[0] gets the first finger touching the screen
        // Pass that touch information to the moveSlider function
        moveSlider(e.touches[0]);
    }
// passive: true tells the browser this listener will not cancel scrolling
}, { passive: true });
// Detect when the user removes their finger from the screen
document.addEventListener("touchend", () => {
    // Stop dragging
    isDragging = false;
});