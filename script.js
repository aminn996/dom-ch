document.addEventListener("DOMContentLoaded", () => {
    const plusButtons = document.querySelectorAll(".fa-plus-circle");
    const minusButtons = document.querySelectorAll(".fa-minus-circle");
    const deleteButtons = document.querySelectorAll(".fa-trash-alt"); // delete icon in HTML
    const likeButtons = document.querySelectorAll(".fa-heart");
    const totalElement = document.querySelector(".total");

    function updateTotal() {
        const cards = document.querySelectorAll(".list-products .card");
        let total = 0;

        cards.forEach(card => {
            const priceEl = card.querySelector(".unit-price");
            const quantityEl = card.querySelector(".quantity");
            if (priceEl && quantityEl) {
                const price = parseFloat(priceEl.textContent);
                const quantity = parseInt(quantityEl.textContent);
                total += price * quantity;
            }
        });

        totalElement.textContent = total.toFixed(2) + " $";
    }

   
    plusButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const quantityEl = btn.parentElement.querySelector(".quantity");
            quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
            updateTotal();
        });
    });

    
    minusButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const quantityEl = btn.parentElement.querySelector(".quantity");
            let quantity = parseInt(quantityEl.textContent);
            if (quantity > 0) {
                quantityEl.textContent = quantity - 1;
                updateTotal();
            }
        });
    });

   
    deleteButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const card = btn.closest(".card");
            card.innerHTML = "";
            const deletedImg = document.createElement("img");
            deletedImg.src = "delete.png";
            deletedImg.alt = "Deleted";
            deletedImg.style.width = "100%";
            deletedImg.style.height = "auto";

            card.appendChild(deletedImg);

            updateTotal();
        });
    });




    likeButtons.forEach(btn => {
        btn.addEventListener("click", (event) => {
            
            const heart = event.target;
            if (heart.style.color === "red") {
                heart.style.color = "black"; 
            } else {
                heart.style.color = "red"; 
            }
        });
    });




updateTotal();
});
