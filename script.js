// KONFIGURASI: Administrator wajib mengganti nilai di bawah dengan nomor WhatsApp resmi LBH
// dalam format internasional tanpa tanda + (contoh: 6281234567890). Ini satu-satunya tempat pengaturan nomor.
const WHATSAPP_LBH = "62895384112459"; // nanti ganti no resmi nya //

document.documentElement.classList.add("js");
// Jaring pengaman: jika ada galat skrip, pastikan konten tetap terlihat
window.addEventListener("error", () =>
  document.documentElement.classList.remove("js"),
);
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};
const icon = (name) => {
  const i = document.createElement("i");
  i.setAttribute("data-lucide", name);
  return i;
};
const waReady = /^\d{9,15}$/.test(WHATSAPP_LBH);

const SERVICES = [
  [
    "HUKUM PIDANA",
    "Informasi dan pendampingan terkait persoalan pidana, hak-hak hukum, serta proses penanganan perkara pidana.",
    "gavel",
    "photo-1589829545856-d10d557cf95f",
  ],
  [
    "HUKUM PERDATA",
    "Penanganan persoalan perdata, termasuk sengketa perjanjian, utang piutang, ganti rugi, dan hubungan hukum antarindividu.",
    "file-signature",
    "photo-1450101499163-c8848c66ca85",
  ],
  [
    "HUKUM KELUARGA & WARIS",
    "Informasi dan bantuan terkait persoalan perkawinan, perceraian, hubungan keluarga, hak anak, serta pembagian waris.",
    "users",
    "photo-1511632765486-a01980e01a18",
  ],
  [
    "HUKUM PERTANAHAN",
    "Informasi dan pendampingan mengenai hak atas tanah, dokumen pertanahan, kepemilikan, dan sengketa tanah.",
    "map",
    "photo-1560518883-ce09059eeffa",
  ],
  [
    "HUKUM KETENAGAKERJAAN",
    "Pendampingan terkait hak pekerja, hubungan industrial, perselisihan ketenagakerjaan, dan pemutusan hubungan kerja.",
    "hard-hat",
    "photo-1551836022-d5d88e9218df",
  ],
  [
    "HUKUM BISNIS & EKONOMI",
    "Informasi hukum mengenai kegiatan usaha, perjanjian bisnis, perlindungan konsumen, dan persoalan ekonomi.",
    "briefcase",
    "photo-1486406146926-c627a92ad1ab",
  ],
  [
    "PERLINDUNGAN PEREMPUAN DAN ANAK",
    "Pendekatan yang mengutamakan perlindungan hak, keselamatan, martabat, dan kepentingan terbaik perempuan serta anak.",
    "shield-check",
    "photo-1573497019940-1c28c88b4f3e",
  ],
  [
    "HAK PENYANDANG DISABILITAS",
    "Informasi dan pendampingan terkait pemenuhan hak, akses terhadap keadilan, perlindungan dari diskriminasi, serta layanan hukum yang inklusif bagi penyandang disabilitas.",
    "accessibility",
    "photo-1521791136064-7986c2920216",
  ],
  [
    "HUKUM ADMINISTRASI NEGARA",
    "Informasi hukum mengenai keputusan, tindakan, pelayanan publik, dan persoalan administrasi pemerintahan.",
    "landmark",
    "photo-1505664194779-8beaceb93744",
  ],
];
const SVC_ALT = [
  "Palu hakim dan buku hukum",
  "Penandatanganan dokumen perjanjian",
  "Keluarga dalam suasana kebersamaan",
  "Rumah dan hunian sebagai gambaran pertanahan",
  "Rekan kerja dalam lingkungan profesional",
  "Gedung perkantoran dan kegiatan usaha",
  "Perempuan profesional",
  "Ruang pertemuan inklusif",
  "Pustaka hukum dan administrasi publik",
];
const PRINCIPLES = [
  [
    "PELAYANAN TANPA DISKRIMINASI",
    "Memberikan kesempatan memperoleh layanan tanpa membedakan suku, agama, gender, kondisi disabilitas, maupun latar belakang sosial.",
    "equal",
  ],
  [
    "PENDEKATAN HUMANIS",
    "Mendengarkan setiap persoalan dengan empati, menghormati martabat manusia, dan memahami kondisi pihak yang membutuhkan bantuan.",
    "heart-handshake",
  ],
  [
    "TRANSPARANSI PELAYANAN",
    "Memberikan penjelasan yang jelas mengenai tahapan layanan, ruang lingkup penanganan, persyaratan, dan ketentuan biaya apabila ada.",
    "eye",
  ],
  [
    "KERAHASIAAN INFORMASI",
    "Menjaga informasi dan data yang disampaikan dengan memperhatikan prinsip kerahasiaan serta ketentuan perlindungan data yang berlaku.",
    "lock-keyhole",
  ],
  [
    "PROFESIONALITAS",
    "Menjalankan pelayanan secara bertanggung jawab berdasarkan kompetensi, integritas, dan ketentuan hukum yang berlaku.",
    "badge-check",
  ],
];
const STEPS = [
  [
    "SAMPAIKAN PERMASALAHAN",
    "Sampaikan gambaran umum persoalan yang sedang dihadapi melalui kanal konsultasi yang tersedia.",
  ],
  [
    "PENELAAHAN AWAL",
    "Informasi awal akan ditelaah untuk memahami pokok persoalan dan ruang lingkup layanan yang mungkin diberikan.",
  ],
  [
    "PENJELASAN LAYANAN & PERSYARATAN",
    "Kami menjelaskan pilihan layanan, tahapan penanganan, persyaratan, dan informasi biaya apabila diperlukan.",
  ],
  [
    "PENDAMPINGAN SESUAI KESEPAKATAN",
    "Apabila permohonan dapat diterima, pendampingan dilaksanakan berdasarkan kesepakatan serta ketentuan hukum yang berlaku.",
  ],
];
const ARTICLES = [
  [
    "Hak dan Kewajiban",
    "Mengenal Hak dan Kewajiban dalam Proses Hukum",
    "Memahami hak dasar masyarakat ketika berhadapan dengan proses dan permasalahan hukum.",
    "photo-1589829545856-d10d557cf95f",
  ],
  [
    "Ketenagakerjaan",
    "Memahami Hak Pekerja dalam Hubungan Ketenagakerjaan",
    "Mengenal prinsip perlindungan pekerja dan langkah awal ketika terjadi perselisihan hubungan kerja.",
    "photo-1551836022-d5d88e9218df",
  ],
  [
    "Perlindungan Kelompok Rentan",
    "Perlindungan Hak Perempuan, Anak, dan Penyandang Disabilitas",
    "Memahami pentingnya perlindungan hak dan akses terhadap keadilan bagi kelompok yang membutuhkan perhatian khusus.",
    "photo-1511632765486-a01980e01a18",
  ],
];
const LEADERS = [
  ["PEMBINA", "Drs. Yonan Arifin, S.H., M.M.", "Advokat Senior", "YA"],
  ["PENASEHAT", "Assoc. Prof. Dr. Ahmad Faiq, S.H., M.H.", "Advokat Senior", "AF"],
  ["KETUA", "Dr. Ir. Hj. Nanik Minarni, M.M.", "", "NM"],
];
const CATEGORIES = [
  "Hukum Pidana",
  "Hukum Perdata",
  "Hukum Keluarga & Waris",
  "Hukum Pertanahan",
  "Hukum Ketenagakerjaan",
  "Hukum Bisnis & Ekonomi",
  "Perlindungan Perempuan dan Anak",
  "Hak Penyandang Disabilitas",
  "Hukum Administrasi Negara",
  "Pendaftaran Relawan & Paralegal",
  "Donasi & Kemitraan",
  "Lainnya",
];
const NAV = [
  ["#tentang", "Tentang Kami"],
  ["#layanan", "Layanan Hukum"],
  ["#prinsip", "Prinsip Pelayanan"],
  ["#tahapan", "Tahapan Bantuan"],
  ["#kisah-pendampingan", "Kisah Pendampingan"],
  ["#edukasi", "Artikel & Edukasi"],
  ["#relawan-paralegal", "Relawan & Paralegal"],
  ["#donasi-kemitraan", "Donasi & Kemitraan"],
  ["#pengurus", "Struktur Pengurus"],
  ["#kontak", "Kontak"],
];
const img = (id, w, alt) => {
  const i = el("img");
  i.addEventListener("load", () => i.classList.add("loaded"));
  i.src = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
  i.alt = alt;
  i.loading = "lazy";
  i.width = w;
  i.height = Math.round(w * 0.625);
  i.onerror = () => i.remove();
  return i;
};

// Dialog: animasi buka/tutup, kunci scroll latar, dan pengembalian fokus
const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lockScroll = (on) => {
  const root = document.documentElement;
  if (on) {
    root.style.setProperty(
      "--sbw",
      window.innerWidth - root.clientWidth + "px",
    );
  }
  root.classList.toggle("dlg-open", on);
};
const openDialog = (d, opener) => {
  if (d.open) return;
  d._opener = opener || null;
  d._closing = false;
  d.classList.remove("is-closing");
  d.showModal();
  lockScroll(true);
};
const closeDialog = (d, restoreFocus = true) => {
  if (!d.open || d._closing) return;
  if (!restoreFocus) d._opener = null;
  const done = () => {
    if (!d._closing) return;
    d._closing = false;
    clearTimeout(d._timer);
    d.removeEventListener("animationend", onEnd);
    d.classList.remove("is-closing");
    d.close();
  };
  const onEnd = (e) => {
    if (e.target === d) done();
  };
  d._closing = true;
  if (reducedMotion()) return done();
  d.classList.add("is-closing");
  d.addEventListener("animationend", onEnd);
  d._timer = setTimeout(done, 450); // cadangan bila animationend tidak terpicu
};
const bindDialog = (d) => {
  // Escape: jalankan animasi tutup alih-alih penutupan instan bawaan browser
  d.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeDialog(d);
  });
  d.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]")) lockScroll(false);
    const o = d._opener;
    d._opener = null;
    if (o && o.isConnected) o.focus({ preventScroll: true });
  });
};

// Layanan
SERVICES.forEach(([t, d, ic, ph], n) => {
  const a = el("article", "card rv overflow-hidden"),
    th = el("div", "thumb");
  th.append(img(ph, 800, SVC_ALT[n]));
  const b = el("div", "p-6"),
    i = el("span", "ico -mt-12 relative z-10 shadow");
  i.append(icon(ic));
  b.append(
    i,
    el("h3", "font-serif text-lg font-semibold text-navy mt-4", t),
    el("p", "mt-2 text-sm text-mute leading-7", d),
  );
  a.append(th, b);
  $("#svcGrid").append(a);
});
// Prinsip
PRINCIPLES.forEach(([t, d, ic], n) => {
  const c = el(
    "article",
    "rv border border-white/15 rounded-md p-6 bg-white/[.03] hover:border-gold transition",
  );
  c.append(
    el("span", "font-serif text-4xl text-gold/70", "0" + (n + 1)),
    el("h3", "mt-3 font-bold text-[13px] tracking-wider text-[#E7CC85]", t),
    el("p", "mt-3 text-sm text-slate-300 leading-7", d),
  );
  $("#prinGrid").append(c);
});
// Tahapan
STEPS.forEach(([t, d], n) => {
  const li = el("li", "rv card p-6 relative");
  const no = el(
    "span",
    "w-[68px] h-[68px] -mt-12 mb-4 rounded-full bg-navy text-gold border-2 border-gold grid place-items-center font-serif text-xl relative z-10",
    "0" + (n + 1),
  );
  no.setAttribute("aria-label", "Langkah " + (n + 1));
  li.append(
    no,
    el("h3", "font-bold text-sm tracking-wide text-navy", t),
    el("p", "mt-3 text-sm text-mute leading-7", d),
  );
  $("#stepGrid").append(li);
});
$("#stepGrid").classList.add("pt-10");
// Artikel
const modal = $("#artModal");
bindDialog(modal);
ARTICLES.forEach(([cat, t, d, ph]) => {
  const a = el("article", "card rv overflow-hidden flex flex-col"),
    th = el("div", "thumb");
  th.append(img(ph, 800, "Ilustrasi topik: " + t));
  const b = el("div", "p-6 flex flex-col flex-1");
  const btn = el("button", "btn btn-navy mt-5 self-start", "Baca Selengkapnya");
  btn.type = "button";
  btn.addEventListener("click", () => {
    $("#artCat").textContent = cat;
    $("#artTitle").textContent = t;
    $("#artDesc").textContent = d;
    openDialog(modal, btn);
  });
  b.append(
    el("p", "kicker", cat),
    el("h3", "font-serif text-xl text-navy mt-2", t),
    el("p", "mt-3 text-sm text-mute leading-7 flex-1", d),
    btn,
  );
  a.append(th, b);
  $("#artGrid").append(a);
});
$("#artClose").addEventListener("click", () => closeDialog(modal));
$("#artCta").addEventListener("click", () => closeDialog(modal, false));
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeDialog(modal);
});
// Pengurus
LEADERS.forEach(([pos, name, desc, ini]) => {
  const c = el("article", "card rv p-8 text-center");
  const av = el("div", "avatar", ini);
  av.setAttribute("aria-hidden", "true");
  c.append(
    av,
    el("p", "kicker mt-7", pos),
    el("h3", "font-serif text-xl text-navy mt-2 leading-snug", name),
  );
  if (desc) c.append(el("p", "mt-2 text-sm text-mute", desc));
  $("#leadGrid").append(c);
});
// Kategori
const sel = $("#kategori");
const ph0 = el("option", "", "Pilih kategori persoalan");
ph0.value = "";
sel.append(ph0);
CATEGORIES.forEach((c) => {
  const o = el("option", "", c);
  o.value = c;
  sel.append(o);
});

// Kisah Pendampingan (skenario ilustratif, bukan perkara nyata)
const STORIES = [
  [
    "Ketenagakerjaan",
    "Ketika Hubungan Kerja Berakhir Tiba-tiba",
    "photo-1551836022-d5d88e9218df",
    "Skenario ilustratif tentang pekerja yang tidak memahami haknya saat hubungan kerja berakhir.",
    [
      "Seorang pekerja menerima pemberitahuan bahwa hubungan kerjanya berakhir. Ia tidak yakin apakah prosesnya sudah sesuai ketentuan dan hak apa saja yang seharusnya ia terima.",
      "Setelah menyampaikan gambaran umum persoalannya, ia memperoleh penjelasan tentang pentingnya mengumpulkan dokumen hubungan kerja, memahami tahapan penyelesaian perselisihan, dan mengetahui pilihan langkah yang tersedia.",
      "Kisah ini menggambarkan bahwa informasi hukum yang jelas membantu seseorang mengambil keputusan dengan lebih tenang. Hasil setiap persoalan bergantung pada fakta dan ketentuan yang berlaku.",
    ],
  ],
  [
    "Pertanahan & Waris",
    "Dokumen Tanah yang Belum Jelas dalam Keluarga",
    "photo-1560518883-ce09059eeffa",
    "Skenario ilustratif tentang kebingungan keluarga mengenai status tanah warisan.",
    [
      "Sebuah keluarga menyadari bahwa dokumen tanah peninggalan orang tua belum tertata dan anggota keluarga memiliki pemahaman yang berbeda tentang pembagiannya.",
      "Melalui konsultasi awal, mereka memperoleh gambaran tentang pentingnya memeriksa kelengkapan dokumen, berkomunikasi secara terbuka, dan mengenali jalur penyelesaian yang tersedia.",
      "Kisah ini menggambarkan nilai pendampingan dan musyawarah dalam menjaga hubungan keluarga. Ini bukan klaim atas penyelesaian perkara tertentu.",
    ],
  ],
  [
    "Perlindungan Perempuan dan Anak",
    "Mencari Rasa Aman dan Informasi yang Tepat",
    "photo-1573497019940-1c28c88b4f3e",
    "Skenario ilustratif tentang pentingnya pendekatan yang aman dan penuh empati.",
    [
      "Seseorang yang merasa tidak aman di lingkungannya ragu untuk meminta bantuan karena khawatir identitasnya diketahui.",
      "Pendekatan yang mengutamakan keselamatan, martabat, dan kerahasiaan membantu pihak yang membutuhkan memahami hak-haknya serta lembaga yang dapat dihubungi. Dalam keadaan darurat, segera hubungi layanan darurat setempat.",
      "Kisah ini menegaskan bahwa kerahasiaan dan empati adalah bagian penting dari akses terhadap keadilan.",
    ],
  ],
];
// Teks alternatif foto kisah (urutan sama dengan STORIES)
const STORY_ALT = [
  "Rekan kerja berdiskusi dan meninjau dokumen di lingkungan kerja profesional",
  "Rumah tinggal keluarga sebagai gambaran kepemilikan tanah dan warisan",
  "Perempuan profesional dalam suasana konsultasi yang hangat dan aman",
];
const storyModal = $("#storyModal");
bindDialog(storyModal);
STORIES.forEach(([cat, t, imageId, sum, paras], n) => {
  const a = el(
    "article",
    "card rv story-card overflow-hidden flex flex-col !bg-white text-ink",
  );
  const art = el("div", "thumb story-thumb");
  art.append(img(imageId, 800, STORY_ALT[n]));
  const b = el("div", "p-6 flex flex-col flex-1");
  const btn = el("button", "btn btn-navy mt-5 self-start", "Baca Kisah");
  btn.type = "button";
  btn.addEventListener("click", () => {
    $("#storyCat").textContent = cat;
    $("#storyTitle").textContent = t;
    const body = $("#storyBody");
    body.replaceChildren(...paras.map((p) => el("p", "", p)));
    openDialog(storyModal, btn);
  });
  b.append(
    el("p", "kicker", cat),
    el("h3", "font-serif text-xl text-navy mt-2", t),
    el("p", "mt-3 text-sm text-mute leading-7 flex-1", sum),
    btn,
  );
  a.append(art, b);
  $("#storyGrid").append(a);
});
$("#storyClose").addEventListener("click", () => closeDialog(storyModal));
storyModal.addEventListener("click", (e) => {
  if (e.target === storyModal) closeDialog(storyModal);
});

// CTA relawan / kemitraan: isi topik formulir tanpa mengirim
document.querySelectorAll("[data-topic]").forEach((b) =>
  b.addEventListener("click", () => {
    sel.value = b.dataset.topic;
    const note = $("#topicNote");
    note.textContent =
      "Topik terpilih: " +
      b.dataset.topic +
      ". Anda dapat mengubahnya sebelum mengirim.";
    note.classList.remove("hidden");
    sel.classList.remove("topic-flash");
    void sel.offsetWidth;
    sel.classList.add("topic-flash");
    $("#form-konsultasi").scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    setTimeout(() => $("#nama").focus({ preventScroll: true }), 600);
  }),
);
sel.addEventListener("change", () => $("#topicNote").classList.add("hidden"));

// Footer
NAV.forEach(([h, t]) => {
  const li = el("li"),
    a = el("a", "hover:text-gold", t);
  a.href = h;
  li.append(a);
  $("#fNav").append(li);
});
SERVICES.forEach(([t]) => {
  const li = el("li"),
    a = el(
      "a",
      "hover:text-gold",
      t.charAt(0) +
        t
          .slice(1)
          .toLowerCase()
          .replace(/\b(&|dan)\b/g, (m) => m),
    );
  a.href = "#layanan";
  li.append(a);
  $("#fSvc").append(li);
});
$("#year").textContent = new Date().getFullYear();

// Navigasi: menu mobile + dropdown
const menu = $("#menu"),
  menuBtn = $("#menuBtn");
const DESKTOP = window.matchMedia("(min-width: 1180px)");
const dropdowns = [...menu.querySelectorAll(".has-dd")];
const triggerOf = (li) => li.querySelector(".dd-trigger");
const setDd = (li, open) => {
  li.classList.toggle("open", open);
  triggerOf(li).setAttribute("aria-expanded", String(open));
};
const closeDds = (except) =>
  dropdowns.forEach((li) => {
    if (li !== except && li.classList.contains("open")) {
      li._byHover = false;
      setDd(li, false);
    }
  });
const setMenu = (open, focus) => {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute(
    "aria-label",
    open ? "Tutup menu navigasi" : "Buka menu navigasi",
  );
  if (!open) closeDds();
  if (!open && focus) menuBtn.focus();
};
menuBtn.addEventListener("click", () =>
  setMenu(!menu.classList.contains("open")),
);
dropdowns.forEach((li) => {
  let timer;
  triggerOf(li).addEventListener("click", () => {
    if (li.classList.contains("open") && !li._byHover) setDd(li, false);
    else {
      closeDds(li);
      li._byHover = false;
      setDd(li, true);
    }
  });
  li.addEventListener("pointerenter", (e) => {
    if (!DESKTOP.matches || e.pointerType !== "mouse") return;
    clearTimeout(timer);
    closeDds(li);
    if (!li.classList.contains("open")) {
      li._byHover = true;
      setDd(li, true);
    }
  });
  li.addEventListener("pointerleave", (e) => {
    if (!DESKTOP.matches || e.pointerType !== "mouse" || !li._byHover) return;
    timer = setTimeout(() => {
      li._byHover = false;
      setDd(li, false);
    }, 180);
  });
});
dropdowns.forEach((li) =>
  li.addEventListener("focusout", (e) => {
    // Pengguna keyboard: tutup dropdown saat fokus berpindah ke luar
    if (DESKTOP.matches && e.relatedTarget && !li.contains(e.relatedTarget)) {
      li._byHover = false;
      setDd(li, false);
    }
  }),
);
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".has-dd")) closeDds();
  if (menu.classList.contains("open") && !e.target.closest(".site-header"))
    setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const openDd = dropdowns.find((li) => li.classList.contains("open"));
  if (openDd) closeDds();
  if (menu.classList.contains("open") && !DESKTOP.matches) setMenu(false, true);
  else if (openDd) triggerOf(openDd).focus();
});
if (DESKTOP.addEventListener)
  DESKTOP.addEventListener("change", () => setMenu(false));
else DESKTOP.addListener(() => setMenu(false));
// Alias tautan pendek -> ID bagian yang sebenarnya
const ALIAS = {
  "#kisah": "#kisah-pendampingan",
  "#relawan": "#relawan-paralegal",
  "#donasi": "#donasi-kemitraan",
};
const goAlias = () => {
  const t = ALIAS[location.hash] && $(ALIAS[location.hash]);
  if (t) t.scrollIntoView();
};
window.addEventListener("hashchange", goAlias);
goAlias();

// Formulir -> WhatsApp
const form = $("#consultForm"),
  status = $("#formStatus");
const say = (msg, ok) => {
  status.textContent = msg;
  status.className =
    "text-sm font-semibold min-h-[1.5rem] " +
    (ok ? "text-emerald-700" : "text-red-700");
};
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = $("#nama").value.trim(),
    telp = $("#telp").value.trim(),
    kat = sel.value,
    ring = $("#ringkasan").value.trim();
  if (!nama || !telp || !kat || !ring)
    return say(
      "Mohon lengkapi nama panggilan, nomor kontak, kategori persoalan, dan ringkasan persoalan.",
      false,
    );
  const digits = telp.replace(/[\s\-().]/g, "");
  if (!/^\+?\d{9,15}$/.test(digits))
    return say(
      "Nomor telepon tidak valid. Gunakan 9–15 digit, misalnya 0812xxxxxxxx.",
      false,
    );
  if (!$("#consent").checked)
    return say(
      "Mohon centang pernyataan persetujuan sebelum melanjutkan.",
      false,
    );
  if (!waReady)
    return say(
      "Nomor WhatsApp resmi belum dikonfigurasi. Silakan hubungi pengelola website.",
      false,
    );
  const pesan = [
    "PERMOHONAN KONSULTASI AWAL LBH NURANI BANGSA",
    "",
    "Nama Panggilan: " + nama,
    "Nomor Pemohon: " + digits,
    "Kategori Persoalan: " + kat,
    "Ringkasan Persoalan: " + ring,
    "",
    "Permohonan ini disampaikan untuk konsultasi awal dan belum merupakan persetujuan penerimaan perkara.",
  ].join("\n");
  const url =
    "https://wa.me/" + WHATSAPP_LBH + "?text=" + encodeURIComponent(pesan);
  const w = window.open(url, "_blank", "noopener,noreferrer");
  if (w)
    say(
      "WhatsApp dibuka di tab baru. Silakan periksa pesan, lalu kirim secara manual.",
      true,
    );
  else
    say(
      "Pemblokir popup mencegah WhatsApp terbuka. Izinkan popup untuk situs ini lalu coba lagi.",
      false,
    );
});

// Tombol mengambang: langsung ke formulir (tidak memakai nomor kecuali dikonfigurasi)
if (waReady) {
  const f = $("#floatWa");
  f.href = "https://wa.me/" + WHATSAPP_LBH;
  f.target = "_blank";
  f.rel = "noopener noreferrer";
}

// Scroll reveal: muncul sekali, dengan jeda bertahap antar kartu dalam satu gelombang
const rvs = document.querySelectorAll(".rv");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      const batch = entries
        .filter((x) => x.isIntersecting)
        .sort(
          (a, b) =>
            a.boundingClientRect.top - b.boundingClientRect.top ||
            a.boundingClientRect.left - b.boundingClientRect.left,
        );
      let k = 0;
      batch.forEach((x) => {
        const r = x.boundingClientRect;
        const inView = r.bottom > 0 && r.top < window.innerHeight;
        x.target.style.setProperty(
          "--d",
          inView ? Math.min(k++, 5) * 70 + "ms" : "0ms",
        );
        x.target.classList.add("in");
        io.unobserve(x.target);
      });
    },
    // Margin atas besar: elemen yang terlewat (loncat ke anchor) tetap ikut ditampilkan
    { threshold: 0.1, rootMargin: "100000px 0px -6% 0px" },
  );
  rvs.forEach((x) => io.observe(x));
} else rvs.forEach((x) => x.classList.add("in"));

// Ikon Lucide: dibuat segera setelah DOM siap, dengan cadangan saat load
const initIcons = () => {
  if (window.lucide) lucide.createIcons();
};
document.addEventListener("DOMContentLoaded", initIcons);
window.addEventListener("load", initIcons);
