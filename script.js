const API_KEY = "c40cb38f";
let currentPage = 1;
let currentSearch = "";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieGrid = document.getElementById("movieGrid");
const prevPage = document.getElementById("prevPage");
const nextPage = document.getElementById("nextPage");
const totalresults = document.getElementById("results");

async function fetchMovies(search, page = 1) {
    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(search)}&page=${page}`;
    const res = await fetch(url);
    const data = await res.json();


    //loggin my data
    console.log(data)
    //see the the data logged Search
    console.log(data.Search)

    //response true 

    totalresults.innerHTML = data.totalResults

    if (data.Response === "True") {
        //add search result here
        renderMovies(data.Search);
    } else {
        movieGrid.innerHTML = `<p class="col-span-full text-center text-red-400">${data.Error}</p>`;
    }
}

//render movies in component
function renderMovies(movies) {
    //add data id as the movie for pop 
    movieGrid.innerHTML = movies.map(movie => ` 
    <div class="bg-gray-800 rounded-lg shadow-lg overflow-hidden cursor-pointer hover:scale-105 transform transition" 
    data-id="${movie.imdbID}">
      <img src="${movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/300x445?text=No+Image'}" 
           alt="${movie.Title}" 
           class="w-full h-72 object-cover">
      <div class="p-4">
        <h2 class="text-lg font-semibold truncate">${movie.Title}</h2>
        <p class="text-gray-400">${movie.Year}</p>
      </div>
    </div>
  `).join("");

    // Add click events to each movie card
    document.querySelectorAll("#movieGrid > div").forEach(card => {
        card.addEventListener("click", async () => {
            const imdbID = card.dataset.id; //try receveice the data id
            const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`);
            const data = await res.json();

            // Populate modal
            document.getElementById("modalPoster").src = data.Poster !== "N/A" ? data.Poster : "https://via.placeholder.com/300x445?text=No+Image";
            document.getElementById("modalTitle").textContent = data.Title;
            document.getElementById("modalYear").textContent = `Year: ${data.Year}`;
            document.getElementById("modalGenre").textContent = `Genre: ${data.Genre}`;
            document.getElementById("modalPlot").textContent = data.Plot;
            document.getElementById("modalRating").textContent = `IMDb Rating: ${data.imdbRating}`;

            // Show modal
            document.getElementById("movieModal").classList.remove("hidden");
            document.getElementById("movieModal").classList.add("flex");
        });
    });
}

// Close modal button
document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("movieModal").classList.add("hidden");
    document.getElementById("movieModal").classList.remove("flex");
});



//search button
searchBtn.addEventListener("click", () => {
    currentSearch = searchInput.value.trim();
    if (currentSearch) {
        currentPage = 1;
        fetchMovies(currentSearch, currentPage);
    }
});
//next page + 1
prevPage.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        fetchMovies(currentSearch, currentPage);
    }
});
// prev page - 1
nextPage.addEventListener("click", () => {
    currentPage++;
    fetchMovies(currentSearch, currentPage);
});

