fetch("./books.json")
    .then(response => response.json())
    .then(data => {

        console.log(data);
        console.log(data.map(book => book.title + book.price));
        console.log(data.map(book => book.title + book.price).join());
        console.log(data.map(book => book.title + book.price).join(""));

        const grid = document.getElementById("shop-grid");
        const search = document.getElementById("search");
        const priceRadio = document.getElementById("price");
        const titleRadio = document.getElementById("title");

        const qty = {};

        function render() {

            const word = search.value.toLowerCase().trim();

            let books = data.filter(book =>
                book.title.toLowerCase().includes(word) ||
                book.description.toLowerCase().includes(word)
            );

            if (priceRadio.checked) {
                books.sort((a, b) => a.price - b.price);
            } else {
                books.sort((a, b) => a.title.localeCompare(b.title));
            }

            grid.innerHTML = books.map(book => `
                <div class="col">
                    <div class="card h-100">
                        <img src="${book.img}"
                             alt="${book.title}"
                             class="card-img-top">

                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${book.title}</h5>
                            <p>Артикул: ${book.vendor_code}</p>
                            <p>${book.description}</p>
                            <p class="fw-bold">Цена: ${book.price} ₽</p>

                            <label class="mt-auto">
                                Заказать:
                                <input type="number"
                                       class="form-control"
                                       data-id="${book.id}"
                                       value="${qty[book.id] || 0}"
                                       min="0">
                            </label>
                        </div>
                    </div>
                </div>
            `).join("");

            if (books.length === 0) {
                grid.textContent = "Книги не найдены";
            }
        }

        grid.addEventListener("input", event => {
            if (event.target.dataset.id) {
                qty[event.target.dataset.id] = Number(event.target.value);
            }
        });

        search.addEventListener("input", render);
        priceRadio.addEventListener("change", render);
        titleRadio.addEventListener("change", render);

        grid.closest("form").addEventListener("submit", () => {

            data.forEach(book => {

                const code = document.createElement("input");
                code.type = "hidden";
                code.name = "vendor_code";
                code.value = book.vendor_code;

                const amount = document.createElement("input");
                amount.type = "hidden";
                amount.name = "amount";
                amount.value = qty[book.id] || 0;

                grid.closest("form").append(code, amount);
            });

        });

        render();

    })
    .catch(error => console.error("Ошибка загрузки каталога:", error));
