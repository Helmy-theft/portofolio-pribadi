
const userContainer = document.getElementById("user-container");

async function getUsers() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        // Memeriksa status respons
        if (!response.ok) {
            throw new Error("Gagal mengambil data");
        }

        // Mengubah respons menjadi JSON
        const users = await response.json();

        // Mengosongkan container
        userContainer.innerHTML = "";

        // Menampilkan minimal 6 pengguna
        users.slice(0, 6).forEach(user => {
            const card = document.createElement("div");
            card.classList.add("user-card");

            const name = document.createElement("h3");
            name.textContent = user.name;

            const email = document.createElement("p");
            email.innerHTML = `<strong>Email:</strong> ${user.email}`;

            const company = document.createElement("p");
            company.innerHTML =
                `<strong>Perusahaan:</strong> ${user.company.name}`;

            const city = document.createElement("p");
            city.innerHTML =
                `<strong>Kota:</strong> ${user.address.city}`;

            // Memasukkan informasi ke kartu
            card.appendChild(name);
            card.appendChild(email);
            card.appendChild(company);
            card.appendChild(city);

            // Memasukkan kartu ke halaman
            userContainer.appendChild(card);
        });

    } catch (error) {
        userContainer.innerHTML = "";

        const errorMessage = document.createElement("p");
        errorMessage.classList.add("error-message");
        errorMessage.textContent = "Maaf, data gagal dimuat";

        userContainer.appendChild(errorMessage);

        console.error("Terjadi kesalahan:", error);
    }
}

// Menjalankan fungsi
getUsers();
