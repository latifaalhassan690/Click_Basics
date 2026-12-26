const likeBtn = document.getElementById("likeBtn");
const heartIcon = document.getElementById("heartIcon");
const likeText = document.getElementById("likeText");
const likeCount = document.getElementById("likeCount");
const startBtn = document.getElementById("startBtn");

let isLiked = false;

likeBtn.classList.add("border-blue-500", "text-blue-600", "bg-blue-50");

likeBtn.onclick = () => {
  isLiked = !isLiked;

  if (isLiked) {
    likeBtn.classList.remove("border-blue-500", "text-blue-600", "bg-blue-50");
    likeBtn.classList.add("border-rose-500", "text-rose-600", "bg-rose-50", "liked-btn");

    heartIcon.classList.remove("fa-regular");
    heartIcon.classList.add("fa-solid", "liked-heart");

    likeText.textContent = "Liked";
    likeCount.textContent = "1 like";
    startBtn.textContent="After_Clicking_the_heart"
  } else {
    likeBtn.classList.remove("border-rose-500", "text-rose-600", "bg-rose-50", "liked-btn");
    likeBtn.classList.add("border-blue-500", "text-blue-600", "bg-blue-50");

    heartIcon.classList.remove("fa-solid", "liked-heart");
    heartIcon.classList.add("fa-regular");

    likeText.textContent = "Like";
    likeCount.textContent = "0 likes";
    startBtn.textContent="Start"

  }

};

