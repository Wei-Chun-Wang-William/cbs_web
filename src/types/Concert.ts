/**
 * Concert interface definition
 */

export interface Concert {
  id: number;
  title: string;
  artist: string;
  date: string;
  venue: string;
  image: string;
  price: number;
  soldOut: boolean;
}
