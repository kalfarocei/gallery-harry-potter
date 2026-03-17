const list = document.getElementById('listado')


fetch('https://hp-api.onrender.com/api/characters')
  .then(response => response.json())
  .then(data => {

    data.forEach(personaje => {
      const createListItem = document.createElement('div')
      createListItem.innerHTML = `

  <img src="${personaje.image ? personaje.image : "media/placeholder.jpg"}">
  <h4>${personaje.name}</h4>`
      list.appendChild(createListItem);

    });

  })

  .catch(error => console.error(error))

