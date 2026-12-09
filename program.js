fetch("./team.json")
    .then(response => response.json())
    .then(data => {

        document.getElementById("team").innerHTML = data.map(person => `
            <div class="col">
                <div class="card h-100 text-center">

                    <img src="${person.photo}"
                         alt="${person.name}"
                         class="photo rounded-circle object-fit-cover mx-auto mt-3">

                    <div class="card-body d-flex flex-column">

                        <p class="text-muted small">${person.role}</p>

                        <h5 class="card-title">${person.name}</h5>

                        <p class="card-text">${person.description}</p>

                        <a href="mailto:${person.email}">${person.email}</a>

                        <div class="mt-auto pt-3">
                            ${person.links.map(link => `
                                <a class="btn btn-outline-secondary btn-sm"
                                   href="${link.url}"
                                   target="_blank"
                                   rel="noopener">
                                    ${link.text}
                                </a>
                            `).join("")}
                        </div>

                    </div>
                </div>
            </div>
        `).join("");

    })
    .catch(error => console.error("Ошибка загрузки данных:", error));

fetch("./program.json")
    .then(response => response.json())
    .then(data => {

        document.getElementById("program-info").innerHTML = `
            <h3>${data.title}</h3>

            <p class="lead">${data.description}</p>

            <h3>О программе</h3>

            <p>${data.about}</p>

            <p class="d-flex flex-wrap gap-2">
                <a class="btn btn-outline-secondary"
                   href="${data.institute_url}"
                   target="_blank">
                    Сайт института
                </a>

                <a class="btn btn-outline-secondary"
                   href="${data.program_url}"
                   target="_blank">
                    Страница образовательной программы
                </a>
            </p>
        `;

    })
    .catch(error => console.error("Ошибка загрузки программы:", error));    