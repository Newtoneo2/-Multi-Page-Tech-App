// --- APPS CLIENT ROUTER SCRIPT ---

/**
 * View Engine Switcher Router
 */
function switchPage(pageId) {
    // Unmount active configuration modules
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Clear anchor status highlighting loops
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => link.classList.remove('active'));

    // Focus and render targeted interface nodes
    document.getElementById(pageId).classList.add('active');
    document.getElementById('nav-' + pageId).classList.add('active');
}

/**
 * Intercepts form data validation paths
 */
function handleFormSubmit(event) {
    event.preventDefault();
    const senderName = document.getElementById('name').value;
    alert(`Parameters sent safely! Welcome to the loop, ${senderName}.`);
    event.target.reset();
}
