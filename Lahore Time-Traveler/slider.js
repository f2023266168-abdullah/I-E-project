document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.comparison-container');
    const thenImage = document.querySelector('.then-image');
    const handle = document.querySelector('.slider-handle');

    let isDragging = false;

    // --- MOUSE/TOUCH DOWN START DRAG ---
    const startDrag = (e) => {
        e.preventDefault();
        isDragging = true;
        container.classList.add('dragging'); 
    };

    // --- MOUSE/TOUCH MOVE CALCULATE POSITION ---
    const dragMove = (e) => {
        if (!isDragging) return;

        // Determine the client X position based on mouse or touch
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        
        const rect = container.getBoundingClientRect();
        const containerLeft = rect.left;
        const containerWidth = rect.width;

        let newX = clientX - containerLeft;

        // Clamp the value to stay within container boundaries
        if (newX < 0) newX = 0;
        if (newX > containerWidth) newX = containerWidth;

        // Update the THEN image clip (width) and the handle position
        thenImage.style.width = `${newX}px`;
        handle.style.left = `${newX}px`;
    };

    // --- MOUSE/TOUCH UP STOP DRAG ---
    const stopDrag = () => {
        isDragging = false;
        container.classList.remove('dragging');
    };

    // Attach listeners to the handle area (container)
    container.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', dragMove);
    document.addEventListener('mouseup', stopDrag);
    
    // Attach listeners for touch devices
    container.addEventListener('touchstart', startDrag);
    document.addEventListener('touchmove', dragMove);
    document.addEventListener('touchend', stopDrag);
});