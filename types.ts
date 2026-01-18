
export interface NavItem {
  label: string;
  path: string;
}

export interface Member {
  name: string;
  role: string;
  imageUrl: string;
}

export interface Album {
  title: string;
  year: string;
  type: string;
  genre: string;
  imageUrl: string;
  tracks: { title: string; duration: string }[];
  isNew?: boolean;
}

export interface Video {
  title: string;
  category: string;
  year: string;
  duration: string;
  imageUrl: string;
}

export interface Ritual {
  date: string;
  month: string;
  location: string;
  venue: string;
  soldOut?: boolean;
}
