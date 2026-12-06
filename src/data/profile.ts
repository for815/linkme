import type { LinkItem, ProfileInfo } from "@/types/linkme";

export const DEFAULT_PROFILE: ProfileInfo = {
  name: "punkin",
  bio: "일상을 즐기는 사람",
  avatarUrl: "/Punkin.JPG",
  handle: "@punkin",
};

export const DEFAULT_LINKS: LinkItem[] = [
  {
    id: "github",
    title: "GitHub",
    subtitle: "소스코드와 프로젝트",
    url: "https://github.com/for815",
    category: "github",
    initialClicks: 128,
  },
  {
    id: "blog",
    title: "블로그",
    subtitle: "일상에 대한 기록",
    url: "https://blog.naver.com/gamgam76",
    category: "blog",
    initialClicks: 94,
  },
  {
    id: "email",
    title: "E-mail",
    subtitle: "말 걸어보기",
    url: "mailto:for815@gmail.com",
    category: "email",
    initialClicks: 76,
  },
];
