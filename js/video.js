/* =========================================================
   video.js: click-to-play video posters
   Henry Rolph, ART 225 Project 5, used by works.html

   Each video starts as a poster image inside a button
   (class "video-poster"). Nothing loads from YouTube until
   the button is clicked; then this script swaps the button
   for the real YouTube player, which starts playing.
   ========================================================= */

// Find every poster button on the page and give each one a click listener
document.querySelectorAll(".video-poster").forEach(function (button) {
    button.addEventListener("click", function () {

        // Build the YouTube player (an iframe) for this button's video.
        // data-video and data-title in the HTML say which video and its title.
        var player = document.createElement("iframe");
        player.src = "https://www.youtube-nocookie.com/embed/" + button.dataset.video + "?autoplay=1";
        player.title = button.dataset.title;
        player.allow = "autoplay; fullscreen";
        player.referrerPolicy = "strict-origin-when-cross-origin";

        // Put the player where the poster button was, and move keyboard focus to it
        button.replaceWith(player);
        player.focus();
    });
});
