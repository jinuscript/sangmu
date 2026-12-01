/** @type {import('next-sitemap').IConfig} */
module.exports = {
  // canonical과 같은 퓨니코드 표기 사용 (송지현변호사.kr)
  siteUrl: "https://www.xn--6l3bu5e7uav1vu2p7ia.kr",
  generateRobotsTxt: true,
  sitemapSize: 7000,
  changefreq: "weekly",
  priority: 0.7,
  // 홈으로 리다이렉트만 하는 페이지와 메타 파일은 제외
  exclude: ["/default", "/icon.svg", "/apple-icon.png", "/favicon.ico"],
};
