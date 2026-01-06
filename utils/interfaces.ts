export interface LoginResponse {
  token: string;
  user: {
    user_id: number;
    name: string;
  };
}

export interface ProfileOption {
  user_id?: number | string;
  community_id?: number | string;
  name: string;
  avatar?: string | null;
  avatar_mime?: string | null;
  background?: string | null;
  background_mime?: string | null;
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

export interface CommentI {
  comment_id: number | string;
  post_id: number | string;
  user_id: number | string;
  name: string;
  avatar?: string;
  avatar_mime?: string;
  text: string | null;
  created_at?: string | null;
}

export interface FollowI {
  member_count?: number | string;
  followers_count?: number | string;
  is_member?: boolean;
  is_following?: boolean;
}

export interface NotificationI {
  notification_id: number | string;
  type: string;
  sent_at: string | null;
  read_flag: number | boolean;
  by_id: number | string | null;
  community_name: string;
  user_name: string;
  avatar?: string;
  avatar_mime?: string;
}

export interface ConversationsI {
  conversation_id: number | string;
  community_id: number | string;
  name: string;
  avatar?: string;
  avatar_mime?: string;
  last_message: string;
  last_message_time: string;
  last_message_author: string;
  is_unread: number | boolean;
}

export interface MessageI {
  conversation_id: number | string;
  user_id: number | string;
  name: string;
  text?: string;
  image?: string;
  image_mime?: string;
  avatar?: string;
  avatar_mime?: string;
}
