
let keranjang = [];
let total = 0;


const nomorWA = "62895xxxxxxx";


const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
  const nama = card.querySelector("h3").innerText;
  const hargaText = card.querySelector("span").innerText;
  const harga = parseInt(hargaText.replace(/[^0-9]/g, ""));

  const tombol = document.createElement("button");
  tombol.innerText = "Tambah +";
  tombol.className = "btn-tambah";
  tombol.onclick = function() {
    keranjang.push({ nama: nama, harga: harga });
    total += harga;
    updateKeranjang();
    tombol.innerText = "Udah Masuk!";
    setTimeout(function() {
      tombol.innerText = "Tambah +";
    }, 1000);
  };
  card.appendChild(tombol);
});

const bar = document.createElement("div");
bar.id = "keranjangBar";
bar.innerHTML = `
  <span id="infoKeranjang">Keranjang kosong</span>
  <button id="btnCheckout">Order via WhatsApp</button>
`;
document.body.appendChild(bar);

function updateKeranjang() {
  const info = document.getElementById("infoKeranjang");
  if (keranjang.length === 0) {
    info.innerText = "Keranjang kosong";
    return;
  }
  const totalFormat = total.toLocaleString("id-ID");
  info.innerText = keranjang.length + " item - Rp" + totalFormat;
}

// Checkout ke WhatsApp
document.getElementById("btnCheckout").onclick = function() {
  if (keranjang.length === 0) {
    alert("Keranjang masih kosong, pilih menu dulu ya");
    return;
  }

  let pesan = "Halo Coffee Jago, saya mau pesan:\n";
  keranjang.forEach(function(item, i) {
    pesan += (i + 1) + ". " + item.nama + " - Rp" + item.harga.toLocaleString("id-ID") + "\n";
  });
  pesan += "Total: Rp" + total.toLocaleString("id-ID");

  const url = "https://wa.me/" + nomorWA + "?text=" + encodeURIComponent(pesan);
  window.open(url, "_blank");
};

document.querySelectorAll('a[href^="#"]').forEach(function(link) {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});