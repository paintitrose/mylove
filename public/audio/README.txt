¿QUIERES PONER SU CANCIÓN FAVORITA EN MP3?
==========================================
1. Coloca tu archivo de audio aquí y llámalo exactamente:
   our-song.mp3

2. Abre src/data/loveConfig.ts y actualiza:
   audio: {
     customTrackUrl: 'audio/our-song.mp3',
     customTrackTitle: 'Nombre de su canción',
     customTrackArtist: 'Artista',
   }

(Nota: usa la ruta relativa 'audio/our-song.mp3' sin barra inicial
para que también funcione perfecto en GitHub Pages).

Si no colocas ningún MP3, la página reproducirá automáticamente
nuestro sintetizador ambiental lo-fi / kalimba hecho con Web Audio API.
