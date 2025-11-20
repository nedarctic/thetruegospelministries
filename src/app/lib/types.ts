export type Event = {
  id: string;
  title: string;
  description: string;
  start_date: string | Date;
  end_date: string | Date;
  location: string | null;
  image: string;
  created_at: string | Date;
  updated_at: string | Date;
  view_count: number;
};

export type Blog = {
  id: string;
  title: string;
  content: string;
  author: number | string;
  created_at: string | Date;
  updated_at: string | Date;
  view_count: number;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  author: number | string;
  created_at: string | Date;
  updated_at: string | Date;
  view_count: number;
  image: string | null;
};

export type Location = {
  id: string;
  region: string | number;
  name: string;
  pastor: string;
  contact: string;
  email: string;
  map_embed_url: string;
};

export type Sermon = {
  id: string;
  title: string;
  description: string;
  speaker: string | number;
  date: string; 
  youtube_url?: string | null;
  image?: string | null;
  created_at: string | Date;
  updated_at: string | Date;
  view_count: number;
};

export type Testimony = {
  id: string;
  title: string;
  content: string;
  author: string | number;
  created_at: string | Date;
  updated_at: string | Date;
  view_count: number;
  image?: string | null;
};

