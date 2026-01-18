const APILINK = 'https://api.jikan.moe/v4/top/anime';
const SEARCHAPI = (query) => `https://api.jikan.moe/v4/anime?q=${query}`;

const main = document.getElementById("section");
const form = document.getElementById("form");
const search = document.getElementById("query");

let currentUrl = APILINK;  // Track current URL to support back button

// Load default top anime when page loads
returnAnime(APILINK);

function returnAnime(url) {
  currentUrl = url;  // Update current URL

  fetch(url)
    .then(res => res.json())
    .then(function(data) {
      console.log(data.data); // Check data received

      main.innerHTML = '';  // Clear previous content before adding new

      data.data.forEach(element => {
        // Create elements for each anime card
        const div_card = document.createElement('div');
        div_card.setAttribute('class', 'card');

        const image = document.createElement('img');
        image.setAttribute('class', 'thumbnail');
        image.src = element.images.jpg.image_url;

        const title = document.createElement('h3');
        title.textContent = element.title;

        // Build the card structure
        div_card.appendChild(image);
        div_card.appendChild(title);

        // Add click event to show detailed view
        div_card.onclick = () => {
          showDetailedView(element);
        };

        main.appendChild(div_card);
      });
    });
}

function showDetailedView(element) {
  main.innerHTML = ''; // Clear current cards

  const container = document.createElement('div');
  container.classList.add('detailed-view-container');

  // Card (thumbnail + title)
  const div_card = document.createElement('div');
  div_card.classList.add('card');

  const image = document.createElement('img');
  image.classList.add('thumbnail');
  image.src = element.images.jpg.image_url;
  div_card.appendChild(image);

  const title = document.createElement('h3');
  title.textContent = element.title;
  div_card.appendChild(title);

  // Info Box (all details + back button)
  const infoBox = document.createElement('div');
  infoBox.classList.add('info-box');

  // Back button
  const backBtn = document.createElement('button');
  backBtn.textContent = 'Back';
  backBtn.classList.add('back-button');
  backBtn.onclick = () => {
    returnAnime(currentUrl);
  };
  infoBox.appendChild(backBtn);

  // Helper function to add heading + info
  function addInfo(titleText, contentText) {
    const heading = document.createElement('h4');
    heading.textContent = titleText;
    heading.classList.add('info-heading');
    infoBox.appendChild(heading);

    const content = document.createElement('p');
    content.textContent = contentText || 'N/A';
    content.classList.add('info-content');
    infoBox.appendChild(content);
  }

  // Add all relevant info:
  addInfo('Title:', element.title);
  addInfo('Type:', element.type);
  addInfo('Episodes:', element.episodes);
  addInfo('Score:', element.score);
  addInfo('Status:', element.status);
  addInfo('Genres:', element.genres.map(g => g.name).join(', '));
  addInfo('Synopsis:', element.synopsis);

  // Append everything to container
  container.appendChild(div_card);
  container.appendChild(infoBox);
  main.appendChild(container);
}

// Listen for form submission (search)
form.addEventListener("submit", (e) => {
  e.preventDefault();  // Prevent page refresh

  const searchItem = search.value;

  if (searchItem) {
    returnAnime(SEARCHAPI(searchItem));  // Fetch and display search results
    search.value = '';  // Clear search input
  }
});
