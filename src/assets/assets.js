// Icons
import githubIcon from './icons/ghwhite.svg';
import instagramIcon from './icons/ig.svg';
import linkedinIcon from './icons/linkedinyellow.png';
import mailIcon from './icons/mail.svg';
import starIcon from './icons/star.svg';

// Branding & Magazine
import clubLogo from './branding/clublogo.jpg';
import joinPoster from './branding/join-poster.png';
import magazineCover from './magazine/cover1crop.jpg';
import allpersons from './events/geek-o-ween.jpeg';

// Events
import geekoweenCosplayImg from './events/cosplay.jpeg';
import oxfordDebateEventImg from './events/debate.jpg';
import silentPatientEventImg from './events/grppic.png';
import womensDayEventImg from './events/womens-day.png';
import oneLinerEventImg from './events/one-liner.png';

// Showcase
import salonyBookImg from './showcase/salonyshawbook.png';

// Announcements
import geekoweenPoster from './announcements/flyer.jpg';
import oxfordDebatePoster from './announcements/debate9.jpeg';
import interviews101Poster from './announcements/anurag.jpg';
import magazineCall2026Poster from './announcements/call26.jpg';
import silentPatientPoster from './announcements/bookdisc.png';
import magazineCall2025Poster from './announcements/call.png';
import clubUnveilingPoster from './announcements/poster.png';

// People
import facultyCoordinatorImg from './people/ib.jpg';
import facultyCoordinator2Img from './people/ip.jpeg';
import coreTeamCover from './people/core-team.png';
import adrijaCoreImg from './people/adr-core.jpeg';
import tirtharajCoreImg from './people/tirtha-core.jpeg';
import arpanCoreImg from './people/arpan-core.jpeg';
import mohuliCoreImg from './people/mohuli-core.jpeg';
import abhimanyuCoreImg from './people/abhi-core.jpeg';

export const icons = {
  github: githubIcon,
  instagram: instagramIcon,
  linkedin: linkedinIcon,
  mail: mailIcon,
  star: starIcon,
};

export const branding = {
  logo: clubLogo,
  magazineCover,
  joinPoster,
  allpersons,
  coreTeamCover,
};

export const featured = [
  {
    title: 'Book',
    link: 'https://www.amazon.in/Secret-History-Donna-Tartt/dp/0140167773?source=ps-sl-shoppingads-lpcontext&ref_=fplfs&psc=1&smid=A1WYWER0W24N8S',
    imgLink: 'https://m.media-amazon.com/images/I/81YhQfeiynL._UF1000,1000_QL80_.jpg',
    description:
      'The Secret History by Donna Tartt - A mesmerizing tale of obsession, betrayal, and murder among classics students at an elite New England college.',
  },
  {
    title: 'Poem',
    link: 'https://www.poetryfoundation.org/poems/46569/do-not-go-gentle-into-that-good-night',
    imgLink: 'https://rainyday.blog/wp-content/uploads/2016/02/dylan-thomas-quote.jpg?w=736',
    description:
      'Do Not Go Gentle Into That Good Night" by Dylan Thomas - A powerful villanelle exploring defiance in the face of mortality.',
  },
  {
    title: 'Web Novel',
    link: 'https://wanderinginn.com/',
    imgLink: 'https://m.media-amazon.com/images/I/81xukYXZJ8L._UF1000,1000_QL80_.jpg',
    description:
      'The Wandering Inn by Pirateaba - An epic fantasy series exploring what it means to find home in a world far from your own.',
  },
];

export const events = [
  {
    title: 'Geek-O-Ween',
    imgLink: geekoweenCosplayImg,
    date: 'November 6, 2026',
    venue: 'GNIT Campus',
    description:
      'A spirited Halloween celebration organised by the GNIT Literary Club featuring an exciting quiz, villain cosplay, and creative model display.',
    onClick: 'https://www.instagram.com/p/DfGbhBzxMbi/',
  },
  {
    title: 'In-House Oxford Debate',
    imgLink: oxfordDebateEventImg,
    date: 'October 9, 2026',
    venue: 'Language Lab II',
    description:
      'The GNIT Literary Club organised an engaging In-House Oxford Debate, encouraging students to challenge ideas, test arguments, and explore diverse perspectives through critical thinking and persuasive rhetoric. The event celebrated the participants’ confidence, reasoning, and public-speaking skills while recognising the winners and appreciating the judges and everyone who contributed to its success.',
    onClick: 'https://www.instagram.com/p/DeZyOGpkyLu/?img_index=1',
  },
  {
    title: 'Interviews 101: Job Interview Survival Guide with Mr. Anurag Bhattacharjee',
    imgLink: interviews101Poster,
    date: 'September 6, 2026',
    venue: 'Google Meet',
    description:
      'The GNIT Literary Club conducted an interactive webinar on Job Interviews, offering practical guidance on communication, aptitude, technical, and behavioural skills to help students approach job interviews with greater confidence.',
    onClick: 'https://www.instagram.com/p/DdN9SajJB5Y/',
  },
  {
    title: 'One-Liner Stories',
    imgLink: oneLinerEventImg,
    date: 'July 24, 2026',
    venue: 'Online',
    description:
      'A creative writing event challenging participants to craft a compelling story in a single line, organised by the GNIT Literary Club.',
    onClick: 'https://www.instagram.com/p/DbJZ3Ttkx7z/?img_index=1',
  },
  {
    title: '24 Hours Poetry Challenge',
    imgLink: null,
    date: 'March 21, 2026',
    venue: 'Online',
    description:
      'A 24 Hours Poetry Challenge on the theme "What Changed, What Didn\'t" organised by the GNIT Literary Club on World Poetry Day.',
    onClick: 'https://www.instagram.com/p/DWk9bfmCSJB/?img_index=1',
  },
  {
    title: "International Women's Day Writing Event",
    imgLink: womensDayEventImg,
    date: 'March 8, 2026',
    venue: 'Online',
    description:
      "An online creative writing event organised by the GNIT Literary Club on the occasion of International Women's Day, 2026.",
    onClick: 'https://www.instagram.com/p/DVnPMo4iYC3/?img_index=1',
  },
  {
    title: 'Book Discussion: The Silent Patient',
    imgLink: silentPatientEventImg,
    date: 'May 8, 2025',
    venue: 'Language Lab-II, GNIT Campus',
    description:
      'Our discussion on The Silent Patient by Alex Michaelides was an engaging exploration of its characters, themes, twists, and psychological depth, with members sharing their interpretations and theories in a lively exchange.',
    onClick: 'https://www.instagram.com/p/DJcJtztJ-Ek/?img_index=1',
  },
];

export const achievements = [
  {
    title: 'Book Published!',
    imgLink: salonyBookImg,
    date: 'March 5, 2026',
    description:
      'Congratulations to Salony Shaw, a dedicated student of the Department of Business Administration, GNIT, on the successful publication of her book ‘SHE: A Psychopath?’. We celebrate her remarkable literary achievement and wish her continued success in her creative journey.',
    onClick: 'https://www.instagram.com/p/DPGC_e4k_q4/',
  },
];

export const announcements = [
  {
    title: 'GEEK-O-WEEN 2K26',
    imgLink: geekoweenPoster,
    date: 'November 6, 2026',
    description:
      'The GNIT Literary Club invites students to GEEK-O-WEEN 2K26, a Halloween celebration featuring villain cosplay, quizzes, music, creative model displays, and more! Students can participate in exciting activities, showcase their creativity, and enjoy a spooky day of fun. Entry is free, and registration is open to all. 🎃👻',
    onClick: 'https://www.instagram.com/p/DfGbhBzxMbi/',
  },
  {
    title: 'In-House Oxford Debate',
    imgLink: oxfordDebatePoster,
    date: 'October 9, 2026',
    description:
      'Are you ready to defend an idea—or challenge one? Join the GNIT Literary Club for an In-House Oxford Debate Event and put your reasoning, research, argumentation, and speaking skills to the test. No prior debating experience required! 📅 9th October 2026 | 🕑 From 2:00 PM | 📍 Language Lab–I, GNIT.',
    onClick: 'https://www.instagram.com/p/DeBxmyiCbAH/',
  },
  {
    title: 'Interviews 101: Job Interview Survival Guide with Mr. Anurag Bhattacharjee',
    imgLink: interviews101Poster,
    date: 'September 6, 2026',
    description:
      "An interactive webinar on Job Interviews was conducted by the GNIT Literary Club, offering practical guidance on communication, aptitude, technical, and behavioural skills to help students approach job interviews with greater confidence with Mr. Anurag Bhattacharjee, CSE'26 Alumnus and a seasoned professional with extensive experience in the corporate world.",
    onClick: 'https://www.instagram.com/p/DdN9SajJB5Y/',
  },
  {
    title: 'Magazine Submission Call (2026)',
    imgLink: magazineCall2026Poster,
    date: 'April 24, 2026',
    description:
      'Calling all writers and artists for the 2026 edition of Literary Musings, official magazine of the GNIT!',
    onClick: 'https://www.instagram.com/p/DX9eos1pDSu/',
  },
  {
    title: 'Book Discussion: The Silent Patient',
    imgLink: silentPatientPoster,
    date: 'May 8, 2025',
    venue: 'Language Lab-II, GNIT Campus',
    description:
      'Dive into the psychological thriller "The Silent Patient" by Alex Michaelides. An engaging discussion about the book\'s themes, characters, and twists followed.',
    onClick: 'https://www.instagram.com/p/DJcJtztJ-Ek/?hl=en&img_index=1',
  },
  {
    title: 'Magazine Submission Call (2025)',
    imgLink: magazineCall2025Poster,
    date: 'April 14, 2025',
    description:
      'Calling all writers and artists! Submissions of over 40 articles, artwork, and creative pieces for the upcoming edition were taken.',
    onClick: 'https://online.fliphtml5.com/smtnf/tsqh/#p=1',
  },
  {
    title: 'Unveiling the Literary Club of GNIT!',
    imgLink: clubUnveilingPoster,
    date: 'April 9, 2025',
    venue: 'Language Lab-II, GNIT Campus',
    description:
      'The event poster and joining link were shared. The Club was revived after a long hiatus!',
    onClick: 'https://www.instagram.com/p/DINaac5pPHw/?hl=en',
  },
];

export const faculty = [
  {
    name: 'Ipsita Chakrabarty',
    imgLink: facultyCoordinator2Img,
    designation: 'Department of Applied Sciences and Humanities',
    position: 'Faculty Coordinator',
  },
  {
    name: 'Dr. Indrajit Bose',
    imgLink: facultyCoordinatorImg,
    designation: 'HOD, Department of Applied Sciences and Humanities',
    position: 'Ex-Faculty Coordinator',
  },
];

export const studentcore = [
  {
    name: 'Adrija Das',
    imgLink: adrijaCoreImg,
    designation: 'CSE, 3rd Year',
    position: 'Student Coordinator',
  },
  {
    name: 'Tirtharaj Bhattacharya',
    imgLink: tirtharajCoreImg,
    designation: 'ECE, 3rd Year',
    position: 'Student Coordinator',
  },
  {
    name: 'Arpan Paul',
    imgLink: arpanCoreImg,
    designation: 'CSE, 3rd Year',
    position: 'Events and Presentations Head',
  },
  {
    name: 'Mohuli Pal',
    imgLink: mohuliCoreImg,
    designation: 'CSE, 3rd Year',
    position: 'Public and Social Relations Head',
  },
  {
    name: 'Abhimanyu Kumar',
    imgLink: abhimanyuCoreImg,
    designation: 'CSE, 3rd Year',
    position: 'Social Media Coordinator',
  },
];
