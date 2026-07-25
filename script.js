// Find the emoji element.
const breakEmoji  = document.querySelector("#break-emoji");
const breakTitle  = document.querySelector("#break-title");
const breakMessage  = document.querySelector("#break-message");

// Find the title element.
const breakButtons = document.querySelectorAll(".break-button")
// Find the message element.

// Find all break buttons.


breakButtons.forEach(function (button) {
  button.addEventListener("click", function () {


   const activities = [
    button.dataset.activityOne,
    button.dataset.activityTwo,
    button.dataset.activityThree
]   ;
    const randomIndex = Math.floor(
    Math.random() * activities.length);


    
    // Find the random activity.
    const selectedEmoji = button.dataset.emoji;
    const selectedTitle = button.dataset.title;

    breakEmoji.textContent = selectedEmoji;
    breakTitle.textContent = selectedTitle;
    breakMessage.textContent =  activities[randomIndex];   
  });
});