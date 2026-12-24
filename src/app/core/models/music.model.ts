/** Álbum: pasta da banda e nome da capa em covers/<band>/<album>.png */
export interface Album {
  readonly band: string;
  readonly title: string;
}

/** Faixa: álbum e nome do arquivo em audio/<band>/<album>/<track>.mp3 */
export interface Track {
  readonly album: Album;
  readonly title: string;
}
