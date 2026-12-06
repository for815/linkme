import type { LinkItem, ProfileInfo } from "@/types/linkme";

export const DEFAULT_PROFILE: ProfileInfo = {
  name: "punkin",
  bio: "일상을 즐기는 사람",
  avatarUrl: "/avatar.svg",
  handle: "@punkin",
};

export const DEFAULT_LINKS: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    subtitle: "소스코드와 프로젝트",
    url: "https://github.com",
    category: "github",
    initialClicks: 128,
  },
  {
    id: "blog",
    title: "블로그",
    subtitle: "일상에 대한 기록",
    url: "https://velog.io",
    category: "blog",
    initialClicks: 94,
  },
  {
    id: "portfolio",
    title: "포트폴리오",
    subtitle: "기술과 성과",
    url: "https://vercel.com",
    category: "portfolio",
    initialClicks: 76,
  },
];
