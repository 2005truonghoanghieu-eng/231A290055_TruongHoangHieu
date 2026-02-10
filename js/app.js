const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genres: ["Hành động", "Khoa học viễn tưởng"],
    poster: "images/inception.jpg",
    director: "Christopher Nolan",
    actors: "Leonardo DiCaprio",
    description: "Một bộ phim về giấc mơ trong giấc mơ."
  },
  {
    id: 2,
    title: "Titanic",
    year: 1997,
    genres: ["Tình cảm", "Tâm lý"],
    poster: "images/titanic.jpg",
    director: "James Cameron",
    actors: "Leonardo DiCaprio, Kate Winslet",
    description: "Câu chuyện tình yêu trên con tàu định mệnh."
  }
];
const movieList = document.getElementById("movieList");

function renderMovies(list) {
  movieList.innerHTML = "";
  list.forEach(movie => {
    const card = document.createElement("div");
    card.className = "movie-card";
    card.innerHTML = `
      <img src="${movie.poster}">
      <div class="info">
        <h4>${movie.title}</h4>
        <p>${movie.year}</p>
      </div>
    `;
    card.onclick = () => openModal(movie);
    movieList.appendChild(card);
  });
}
const genreList = document.getElementById("genreList");

const genres = [...new Set(movies.flatMap(m => m.genres))];

genres.forEach(g => {
  genreList.innerHTML += `
    <label>
      <input type="checkbox" value="${g}">
      ${g}
    </label><br>
  `;
});
function filterMovies() {
  const keyword = searchInput.value.toLowerCase();
  const checkedGenres = [...document.querySelectorAll("#genreList input:checked")]
    .map(cb => cb.value);

  let result = movies.filter(movie => {
    const matchTitle = movie.title.toLowerCase().includes(keyword);
    const matchGenre =
      checkedGenres.length === 0 ||
      checkedGenres.some(g => movie.genres.includes(g));

    return matchTitle && matchGenre;
  });

  renderMovies(result);
}
function debounce(fn, delay = 400) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", debounce(filterMovies));

genreList.addEventListener("change", filterMovies);
const modal = document.getElementById("movieModal");
const modalBody = document.getElementById("modalBody");

function openModal(movie) {
  modal.style.display = "block";
  modalBody.innerHTML = `
    <img src="${movie.poster}" width="100%">
    <h2>${movie.title}</h2>
    <p><b>Năm:</b> ${movie.year}</p>
    <p><b>Đạo diễn:</b> ${movie.director}</p>
    <p><b>Diễn viên:</b> ${movie.actors}</p>
    <p>${movie.description}</p>
  `;
}

document.querySelector(".close").onclick = () => {
  modal.style.display = "none";
};
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light");
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  toggle.checked = true;
}
renderMovies(movies);
