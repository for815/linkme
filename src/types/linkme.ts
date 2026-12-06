export type LinkCategory =
  | "github"
  | "blog"
  | "youtube"
  | "instagram"
  | "x"
  | "portfolio"
  | "email";

export interface ProfileInfo {
  name: string;
  bio: string;
  avatarUrl: string;
  handle?: string;
}

export interface LinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  category: LinkCategory;
  initialClicks: number;
}
