export interface CreatorSocialLink {
  label: string;
  url: string;
}

export interface CreatorProfile {
  name: string;
  role: string;
  location: string;
  bio: string;
  mission: string;
  email: string;
  socialLinks: CreatorSocialLink[];
}

export const CREATOR_PROFILE: CreatorProfile = {
  name: 'Mukund k',
  role: 'Creator & Builder',
  location: '',
  bio: 'Hi, I am Mukund k — I created Zinter studio as a free creative hub where students, beginners, and digital artists can ask zinter AI any question about graphics, learn 3D design, explore visual effects, and build real skills without paying for expensive courses or software.',
  mission:
    'The purpose of this website is simple: remove the cost and confusion around graphics, 3D modeling, shaders, and VFX so anyone with curiosity and a browser can learn, ask questions, and start creating right away.',
  email: '',
  socialLinks: [],
};
