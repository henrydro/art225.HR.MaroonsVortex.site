/*
    Henry Rolph
    contact.js (contact form hint)
    ART 225 Project 6 / CS 200 final
*/

// Contact form hint: swaps the message box's sample text to match the chosen subject
function topicHint() {
    var topic = document.getElementById("cf-topic").value;
    var message = document.getElementById("cf-message");

    if (topic === "MaroonsVortex: Clothing support") {
        message.placeholder = "Issue with an order or item? Please give specifics on the problem. (Clothing orders coming soon.)";
    } else if (topic === "MaroonsVortex: Design commission") {
        message.placeholder = "What do you need designed (logo, poster, album art, shirt graphic)? Include your timeline, budget, and links to any references. (Commissions coming soon.)";
    } else if (topic === "MaroonsVortex: General inquiry") {
        message.placeholder = "What would you like to know?";
    } else if (topic === "MaroonsVortex: Report a problem with site") {
        message.placeholder = "Which page, what device and browser, and what happened?";
    } else if (topic === "MaroonsVortex: Personal message") {
        message.placeholder = "What would you like to send through the vortex?";
    } else {
        message.placeholder = "Pick a subject above, then write your message here.";
    }
}

// Run once on page load, in case the browser remembered a subject after a refresh
topicHint();
