const apiUrl = () => {

    const breedSelect = document.getElementById('breedSelect');
    const loadDogs = document.getElementById('loadDogs');
    const gallery = document.getElementById('dog');

    fetch('https://dog.ceo/api/breeds/list/all')
        .then(response => response.json())
        .then(data => {
            // console.log(data.message);
            const breeds = Object.keys(data.message);
            breeds.forEach(breed => {

                const option = document.createElement('option');
                option.value = breed;
                option.textContent = breed.charAt(0).toUpperCase() + breed.slice(1);
                breedSelect.appendChild(option);

                loadDogs.addEventListener('click', () => {
                    const selectedBreed = breedSelect.value;
                    gallery.innerHTML = '';

                    let url = 'https://dog.ceo/api/breeds/image/random';
                    if (selectedBreed) {
                        url = `https://dog.ceo/api/breed/${selectedBreed}/images/random`;
                    }

                    fetch(url)
                        .then(res => res.json())
                        .then(data => {
                            const images = Array.isArray(data.message) ? data.message : [data.message];
                            images.forEach(imgUrl => {
                                const card = document.createElement('div');
                                card.classList.add('dog-card');
                                card.innerHTML = `<img src="${imgUrl}" alt="dog image">`;
                                gallery.appendChild(card);
                            });
                        })
                        .catch(err => {
                            console.error("Error fetching dog images", err);
                            gallery.textContent = 'Failed to load dog images.';
                        });
                });
            });
        })
        .catch(err => {
            console.error("Error", err);
            gallery.textContent = 'Failed to load dog breeds.';
        })
};

apiUrl();