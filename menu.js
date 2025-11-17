 const searchInput = document.querySelector('.navbar input');
  const genreButtons = document.querySelectorAll('.navbar a.genre, .navbar a.genre-active');
  const movieCards = document.querySelectorAll('.movie-card');

  // Data genre untuk setiap film
  const movieGenres = {
    "Maleficent": "Fantasi",
    "The Lord of the Rings": "Fantasi",
    "Harry Potter": "Fantasi",
    "Narnia": "Fantasi",
    "Wednessday": "Fantasi",
    "Beauty and the Beast": "Romansa",
    "Bridge to Terabithia": "Romansa",
    "OneDay": "Romansa",
    "500 Day of Summer": "Romansa",
    "Titanic": "Romansa",
    "Interstellar": "Aksi",
    "Jack the Giant Slayer": "Aksi",
    "Jumanji": "Aksi",
    "The Maze Runner": "Aksi",
    "The Hunger Games": "Aksi",
    "Dark": "Thriller",
    "MEGAN": "Thriller",
    "Final Destination": "Thriller",
    "Joker": "Thriller",
    "It": "Thriller",
    "The Conjuring": "Horor",
    "Annabelle": "Horor",
    "Insideous": "Horor",
    "The Nun": "Horor",
    "Cabin Into the Woods": "Horor"
  };

  // Fungsi untuk filter berdasarkan genre dan pencarian
  function filterMovies() {
    const searchText = searchInput.value.toLowerCase();
    const activeGenre = document.querySelector('.navbar a.active')?.textContent || 'Semua';

    movieCards.forEach(card => {
      const title = card.textContent.trim();
      const genre = movieGenres[title] || 'Semua';

      const cocokGenre = (activeGenre === 'Semua') || (genre.toLowerCase() === activeGenre.toLowerCase());
      const cocokSearch = title.toLowerCase().includes(searchText);

      card.style.display = (cocokGenre && cocokSearch) ? 'block' : 'none';
    });
  }

  // Event untuk pencarian realtime
  searchInput.addEventListener('input', filterMovies);

  // Event untuk klik tombol genre
  genreButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      genreButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterMovies();
    });
  });

  // Jalankan filter pertama kali
  filterMovies();

   // ===== POPUP SCRIPT =====
  const popup = document.getElementById('popup');
  const popupTitle = document.getElementById('popup-title');
  const popupDesc = document.getElementById('popup-desc');
  const popupVideo = document.getElementById('popup-video');
  const closeBtn = document.querySelector('.close-btn');

  const movieInfo = {

        "Beauty and the Beast": { 
      desc: "Cinta tumbuh antara Belle dan pangeran yang dikutuk menjadi monster. Hanya cinta sejati yang bisa mematahkan kutukan tersebut.",
      video: "trailer/beast.mp4"
    },

    "Evil Dead": { 
      desc: "Evil Dead Rise menceritakan kisah mengejutkan tentang dua saudara perempuan yang terasing yang reuninya dipersingkat oleh munculnya setan yang merasuki manusia, mendorong mereka ke dalam pertempuran utama untuk bertahan hidup saat mereka menghadapi versi keluarga paling mengerikan yang bisa dibayangkan.",
      video: "trailer/evildead.mp4"
    },

    "Maleficent": { 
      desc: "Kisah peri kuat bernama Maleficent yang dikhianati oleh manusia yang dicintainya. Amarahnya membuat ia mengutuk bayi raja menjadi tertidur selamanya, namun seiring waktu, Maleficent menyadari arti cinta sejati yang sesungguhnya.",
      video: "trailer/malef.mp4"
    },

    "The Conjuring": { 
      desc: "Kisah penyihir yang berhati baik namun dikhianati, dan berjuang melindungi kerajaan Moor.",
      video: "trailer/The conjuring.mp4"
    },

    "The Lord of the Rings": { 
      desc: "Perjalanan Frodo Baggins untuk menghancurkan cincin sakti yang bisa menguasai dunia. Bersama sahabat-sahabatnya, ia menghadapi kejahatan besar yang mengancam Middle-Earth.",
      video: "trailer/lotr.mp4"
    },

    "500 Day of Summer": { 
      desc: "Seorang pria jatuh cinta pada gadis bernama Summer, namun hubungan mereka tak berjalan seperti yang ia harapkan. Sebuah kisah realistik tentang cinta dan patah hati.",
      video: "trailer/summer.mp4"
    },

    "MEGAN": {
      desc: "Boneka AI cerdas yang diciptakan untuk melindungi anak kecil mulai menunjukkan perilaku mengerikan dan tak terkendali.",
      video: "trailer/megan.mp4"
    },
    "Titanic": {
      desc: "Cinta yang tumbuh di atas kapal megah yang tenggelam.",
      video: "trailer/titanic.mp4"
    },

    "Narnia": {
      desc: "Empat bersaudara menemukan dunia ajaib bernama Narnia di dalam lemari tua. Mereka harus membantu singa Aslan mengalahkan penyihir jahat yang membuat Narnia membeku.",
      video: "trailer/narnia.mp4"
    },

"Wednessday": {
      desc: "Wednesday Addams, gadis cerdas dan misterius, bersekolah di Nevermore Academy. Di sana, ia menyelidiki serangkaian pembunuhan dan rahasia kelam tentang keluarganya.",
      video: "trailer/wednesday.mp4"
    },

"Joker": {
      desc: "Arthur Fleck, seorang badut pesta, hidup dalam keadaan sulit bersama ibunya yang sakit-sakitan. Karena orang-orang menganggapnya aneh, ia memutuskan untuk berubah menjadi jahat dan membuat kekacauan.",
      video: "trailer/joker.mp4"
    },

"OneDay": {
      desc: "Dua sahabat yang bertemu setiap tahun pada tanggal yang sama, selama puluhan tahun, menyadari bahwa cinta sejati mungkin selalu ada di depan mata.",
      video: "trailer/oneday.mp4"
    },
    
"Final Destination": {
      desc: "Sekelompok remaja yang lolos dari kematian menghadapi nasib mereka satu per satu ketika kematian menagih kembali “gilirannya”.",
      video: "trailer/final.mp4"
    },

"Bridge to Terabithia": {
      desc: "Dua anak membangun dunia fantasi bernama Terabithia untuk melarikan diri dari kenyataan hidup. Persahabatan mereka membawa pelajaran berharga tentang kehilangan dan keberanian.",
      video: "trailer/bridge.mp4"
    },
    
"Jumanji": {
      desc: "Sekelompok remaja terjebak dalam permainan video ajaib bernama Jumanji. Untuk keluar, mereka harus menaklukkan dunia berbahaya di dalamnya.",
      video: "trailer/jumanji.mp4"
    },
    
"The Maze Runner": {
      desc: "Thomas terbangun di tengah labirin raksasa tanpa ingatan. Bersama teman-temannya, ia harus mencari jalan keluar sambil mengungkap rahasia kelam di balik labirin.",
      video: "trailer/maze.mp4"
    },
    
"Interstellar": {
      desc: "Seorang pilot luar angkasa melakukan perjalanan melintasi lubang hitam untuk mencari planet baru demi menyelamatkan umat manusia.",
      video: "trailer/interstellar.mp4"
    },
    
"Dark": {
      desc: "misteri yang menceritakan tentang hilangnya seorang anak di kota kecil Winden, Jerman, yang memicu serangkaian peristiwa yang mengungkap rahasia kelam dan hubungan antar-generasi melalui perjalanan waktu.",
      video: "trailer/dark.mp4"
    },

"LA LA LAND": {
      desc: "Kisah cinta antara pianis jazz dan calon aktris di Los Angeles. Mereka berjuang mengejar impian meski cinta mereka harus diuji oleh kenyataan.",
      video: "trailer/oneday.mp4"
    },

"Twilight": {
      desc: "Bella jatuh cinta pada Edward, seorang vampir tampan. Cinta mereka harus melawan bahaya antara dua dunia yang berbeda.",
      video: "trailer/twilight.mp4"
    },

"Annabelle": {
      desc: "Boneka berhantu yang menjadi wadah roh jahat mulai meneror pemilik barunya.",
      video: "trailer/ana.mp4"
    },

    "Snow White and the Hunstman": {
      desc: "Putri salju yang kabur dari ratu jahat menemukan kekuatan dalam dirinya untuk melawan dan merebut kembali kerajaannya.",
      video: "trailer/snow.mp4"
    },

    "Cabin Into the Woods": {
      desc: "Lima teman berlibur ke kabin terpencil tanpa tahu bahwa mereka sedang dijadikan eksperimen oleh kekuatan misterius.",
      video: "trailer/cabin.mp4"
    },

    "It": {
      desc: "Sekelompok anak menghadapi makhluk jahat berbentuk badut bernama Pennywise yang memangsa ketakutan mereka.",
      video: "trailer/it.mp4"
    },

    "The Heart of the Sea": {
      desc: "Kisah tentang tenggelamnya sebuah kapal perburuan paus dari New England akibat ulah ikan paus raksasa pada tahun 1820 - sebuah peristiwa yang kemudian menginspirasi novel terkenal Moby-Dick.",
      video: "trailer/sea.mp4"
    },

    "The Nun": {
      desc: "Seorang biarawati muda menyelidiki kematian misterius di biara Rumania dan menemukan kehadiran iblis Valak.",
      video: "trailer/nun.mp4"
    },

    "Jack the Giant Slayer": {
      desc: "Petani muda bernama Jack tanpa sengaja membuka gerbang ke dunia raksasa dan harus menyelamatkan putri kerajaan dari ancaman mereka.",
      video: "trailer/jack.mp4"
    },

    "Harry Potter": {
      desc: "Kisah bocah penyihir bernama Harry Potter yang bersekolah di Hogwarts. Bersama Ron dan Hermione, ia berjuang melawan penyihir jahat Voldemort yang ingin menguasai dunia sihir.",
      video: "trailer/harry.mp4"
    },

    "Insideous": {
      desc: "Tentang sebuah keluarga yang putranya masuk ke kondisi koma secara misterius dan menjadi wadah bagi entitas iblis dari alam astral.",
      video: "trailer/inside.mp4"
    },

    "The Hunger Games": {
      desc: "Sebuah kisah fiksi ilmiah distopia tentang seorang gadis bernama Katniss Everdeen yang harus mengikuti sebuah permainan mematikan tahunan di negara Panem untuk bertahan hidup dan melawan penindasan yang dilakukan oleh Capitol.",
      video: "trailer/hunger.mp4"
    }

  };

  document.querySelectorAll('.movie-card').forEach(card => {
    card.addEventListener('click', () => {
      const title = card.textContent.trim();
      if (movieInfo[title]) {
        popupTitle.textContent = title;
        popupDesc.textContent = movieInfo[title].desc;
        popupVideo.querySelector('source').src = movieInfo[title].video;
        popupVideo.load();
        popup.style.display = 'flex';
      }
    });
  });

  closeBtn.addEventListener('click', () => {
    popup.style.display = 'none';
    popupVideo.pause();
  });

  window.addEventListener('click', e => {
    if (e.target === popup) {
      popup.style.display = 'none';
      popupVideo.pause();
    }
  });

  function yo() {
    alert ('serius mau logout? 🥺')
  }