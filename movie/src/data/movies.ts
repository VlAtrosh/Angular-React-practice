import type { Movie } from '../types';

export const movies: Movie[] = [
  {
    id: 1,
    title: 'Побег из Шоушенка',
    year: 1994,
    genre: 'Драма',
    rating: 9.3,
    poster: 'https://static.okko.tv/images/v4/4d51167c-5469-4d56-8060-88561255323a',
  },
  {
    id: 2,
    title: 'Крестный отец',
    year: 1972,
    genre: 'Драма',
    rating: 9.2,
    poster:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy-YqXTjpWvE8qUU0OqWPlfpdNNoLl3hkQj1mqpWKtlRSC6uKjNnLTaAFw&s=10',
  },
  {
    id: 3,
    title: 'Темный рыцарь',
    year: 2008,
    genre: 'Боевик',
    rating: 9.0,
    poster: 'https://ir.ozone.ru/s3/multimedia-s/6650374168.jpg',
  },
  {
    id: 4,
    title: 'Криминальное чтиво',
    year: 1994,
    genre: 'Криминал',
    rating: 8.9,
    poster:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8Umqvmo2736wMOCRBsH0nzDSzWmCNui05OIl8JK_8scz8FtHOmmWLi6I0&s=10',
  },
  {
    id: 5,
    title: 'Властелин колец',
    year: 2001,
    genre: 'Фэнтези',
    rating: 8.8,
    poster: 'https://ir.ozone.ru/s3/multimedia-7/c1000/6639120511.jpg',
  },
  {
    id: 6,
    title: 'Форрест Гамп',
    year: 1994,
    genre: 'Драма',
    rating: 8.8,
    poster: 'https://i.ebayimg.com/images/g/y9gAAOSwUQhi-9Nq/s-l1200.jpg',
  },
  {
    id: 7,
    title: 'Начало',
    year: 2010,
    genre: 'Фантастика',
    rating: 8.8,
    poster:
      'https://cdnrrviubnyuntopbez5.svc.cdn.yandex.net/get-kinopoisk-image/1629390/8ab9a119-dd74-44f0-baec-0629797483d7/600x900',
  },
  {
    id: 8,
    title: 'Матрица',
    year: 1999,
    genre: 'Фантастика',
    rating: 8.7,
    poster: 'https://cdn.ananasposter.ru/image/cache/catalog/poster/film/76/35644-1000x830.jpg',
  },
  {
    id: 9,
    title: 'Бойцовский клуб',
    year: 1999,
    genre: 'Триллер',
    rating: 8.8,
    poster: 'https://cdn.ananasposter.ru/image/cache/catalog/poster/film/87/6240-1000x830.jpg',
  },
  {
    id: 10,
    title: 'Интерстеллар',
    year: 2014,
    genre: 'Фантастика',
    rating: 8.6,
    poster: 'https://ir.ozone.ru/s3/multimedia-w/c1000/6190791140.jpg',
  },
  {
    id: 11,
    title: 'Зеленая миля',
    year: 1999,
    genre: 'Драма',
    rating: 9.1,
    poster:
      'https://static.kinoafisha.info/k/movie_posters/800x1200/upload/movie_posters/9/0/4/4982409/389580731653464943.jpg',
  },
  {
    id: 12,
    title: 'Один дома',
    year: 1990,
    genre: 'Комедия',
    rating: 7.6,
    poster:
      'https://avatars.mds.yandex.net/get-mpic/14836541/2a000001997ce8ec037445d162e5ca2c91ab/orig',
  },
];

export const genres: string[] = [...new Set(movies.map((m) => m.genre))];
