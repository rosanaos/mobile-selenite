export interface LoginResponse {
  token: string;
  user: {
    user_id: number;
    name: string;
  };
}

export interface PostI {
  post_id: number;
  author_id: number;
  community_id: number | null;
  text: string | null;
  image: string | null;
  mime: string | null;
  exclusive: number;
  created_at: string;
  likes: number;
  is_liked: boolean;
  comments: number;
  name: string;
  avatar: string | null;
  avatar_mime: string | null;
}
