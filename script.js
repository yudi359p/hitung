const KUNCI = "catatan-angka";
const awal = () => [1, 2, 3, 4].map(i => ({ nama: "Nama " + i, angka: [] }));
let data = awal();
try { data = JSON.parse(localStorage.getItem(KUNCI)) || data; } catch (e) {}

const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(data)); } catch (e) {} };
const format = n => n.toLocaleString("id-ID", { maximumFractionDigits: 6 });
const daftar = document.getElementById("daftar");

function buatKartu(orang) {
  const kartu = document.createElement("section");
  kartu.innerHTML = `
    <input class="nama" aria-label="Nama">
    <form><input type="number" step="any" placeholder="Angka" aria-label="Angka" required><button>Tambah</button></form>
    <ul></ul>
    <div class="total"></div>`;

  const nama = kartu.querySelector(".nama");
  const form = kartu.querySelector("form");
  const isian = form.querySelector("input");
  const ul = kartu.querySelector("ul");

  function tampil() {
    ul.innerHTML = "";
    orang.angka.forEach((n, i) => {
      const li = document.createElement("li");
      li.textContent = format(n);
      const hapus = document.createElement("button");
      hapus.textContent = "✕";
      hapus.title = "Hapus angka ini";
      hapus.onclick = () => { orang.angka.splice(i, 1); simpan(); tampil(); };
      li.appendChild(hapus);
      ul.appendChild(li);
    });
    const total = orang.angka.reduce((a, b) => a + b, 0);
    kartu.querySelector(".total").textContent = "Total: " + format(total);
  }

  nama.value = orang.nama;
  nama.oninput = () => { orang.nama = nama.value; simpan(); };
  form.onsubmit = e => {
    e.preventDefault();
    orang.angka.push(Number(isian.value));
    isian.value = "";
    isian.focus();
    simpan();
    tampil();
  };

  tampil();
  return kartu;
}

const render = () => daftar.replaceChildren(...data.map(buatKartu));

// Klik dua kali untuk konfirmasi hapus semua
const reset = document.getElementById("reset");
reset.onclick = () => {
  if (reset.dataset.yakin) {
    data.forEach(o => o.angka = []);
    simpan();
    render();
    delete reset.dataset.yakin;
    reset.textContent = "Hapus semua angka";
  } else {
    reset.dataset.yakin = "1";
    reset.textContent = "Klik sekali lagi untuk menghapus";
  }
};

render();
