import { ExperienceEntry } from './models';

// Newest first. RippleHire appears once; each lens shows the points that matter to it.
export const EXPERIENCE: ExperienceEntry[] = [
  {
    organization: 'RippleHire',
    lenses: ['engineering', 'product'],
    roles: [
      {
        title: 'Software Engineer',
        period: 'June 2023 – Present',
        points: {
          engineering: [
            'Contributed to email automation functionality, implementing frontend features and integrating user-facing workflows with backend systems.',
            'Built and enhanced user-facing product features across frontend and backend using Angular and Java.',
            'Collaborated with cross-functional teams to translate requirements into functional features.',
            'Worked on UX improvements, debugging, implementation, and Agile iterations.',
            'Participated in quality reviews and mentored an intern on architecture, coding standards, and debugging.',
          ],
          product: [
            'Collaborated with Product Managers, Business Analysts, and engineering teammates.',
            'Translated requirements into functional product features.',
            'Improved user experience through interface enhancements and iterative development.',
            'Delivered user-facing features through quality reviews and Agile iterations.',
          ],
        },
      },
      {
        title: 'Software Engineer Intern',
        period: 'January 2023 – June 2023',
        points: {
          engineering: [
            'Developed responsive web pages using Angular, TypeScript, HTML, and CSS.',
            'Revamped Campaign and Events sections.',
            'Collaborated with the team to deliver product requirements.',
          ],
          product: [
            'Revamped the user-facing Campaign and Events sections.',
            'Collaborated with the team to deliver product requirements.',
          ],
        },
      },
    ],
  },
  {
    organization: 'Google Product Experts — YouTube',
    lenses: ['product'],
    roles: [
      {
        title: 'Platinum Google Product Expert',
        period: '2022 – Present',
        points: {
          product: [
            'Regularly helped users troubleshoot YouTube product issues.',
            'Explained platform functionality and helped users navigate product challenges.',
            'Developed an understanding of user pain points and usability challenges.',
            'Built communication, problem-solving, and user empathy skills.',
          ],
        },
      },
    ],
  },
  {
    organization: 'Postman',
    lenses: ['product'],
    roles: [
      {
        title: 'Student Product Expert',
        period: 'Student program',
        points: { product: ['Promoted API literacy and understanding of developer workflows.'] },
      },
    ],
  },
];
