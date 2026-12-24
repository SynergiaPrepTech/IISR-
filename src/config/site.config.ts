export const site = {
  name: "Indian Institute of Social Reform & Research",
  url: "https://www.iisrr.in/",
  email: "iisrr09@gmail.com",
  research: "iisrr.research@gmail.com",
  phone: "+91 94330 82740",
  address: "P-14, Regent Estate, Flat 3B, Jadavpur, Kolkata 700092, West Bengal, India",
  director: "Prof. (Dr.) Asit Kr. Das",
  registration:
    "Registered under the West Bengal Societies Registration Act, 1961 · SO210729 (2013–14)",
  logo: "/images/branding/seal.png",
};
/** Full path, so the logo and Home link work from every page. */
export const home = "/#top";
export const official = (path: string) => site.url + path + "/";
export const uploads = site.url + "mainsite/wp-content/uploads/";
export const links = {
  guide: official("journal/guidelines-for-author"),
  archive: official("previous-issues"),
  aims: official("aims-objectives"),
  gallery: official("photo-gallery"),
  meetings: official("conference"),
  training: official("training-workshop"),
  notices: official("announcement"),
  journal: official("journal"),
  current: official("current-issue"),
  copyright: uploads + "2020/11/COPYRIGHT-AGREEMENT-FORM.pdf",
  membership:
    uploads +
    "2020/11/APPLICATION-FOR-MEMBERSHIP-OF-IISRR-INTERNATIONAL-JOURNAL-OF-RESEARCH.pdf",
};
