export interface HomePhotoItem {
  src: string;
  alt: {
    zh: string;
    en: string;
  };
  rotate: string;
  offset: string;
  position?: string;
}

export const homePhotos: HomePhotoItem[] = [
  {
    src: '/photos/IMG_4029.jpg',
    alt: {
      zh: '寺庙建筑照片',
      en: 'Temple architecture photograph'
    },
    rotate: '-2.5deg',
    offset: '22px',
    position: 'center'
  },
  {
    src: '/photos/IMG_4035.JPG',
    alt: {
      zh: '湖边风景照片',
      en: 'Lakeside landscape photograph'
    },
    rotate: '1.4deg',
    offset: '6px',
    position: 'center'
  },
  {
    src: '/photos/IMG_4904.jpeg',
    alt: {
      zh: '蓝天下的树枝和屋檐照片',
      en: 'Branches and roofline under blue sky'
    },
    rotate: '-1.1deg',
    offset: '18px',
    position: 'center'
  },
  {
    src: '/photos/IMG_5096.jpeg',
    alt: {
      zh: '树林步道照片',
      en: 'Forest trail photograph'
    },
    rotate: '1.8deg',
    offset: '10px',
    position: 'center'
  },
  {
    src: '/photos/IMG_7042.jpeg',
    alt: {
      zh: '冬日湖面照片',
      en: 'Winter lake photograph'
    },
    rotate: '-1.6deg',
    offset: '24px',
    position: 'center'
  }
];
