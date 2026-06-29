import type { EducationItem, CertificateItem, HackathonItem, AchievementItem } from '@/types';

export const EDUCATION_DATA: readonly EducationItem[] = [
  {
    id: 'edu-1',
    institution: 'University Computer Science Institute',
    degree: 'B.S. in Computer Science',
    period: '2022 — 2026 (Graduating May 2026)',
    gpa: '3.88 / 4.00',
    coursework: [
      'Distributed Operating Systems',
      'Advanced Algorithms & Complexity',
      'Compiler Construction',
      'Database Systems Architecture',
      'Computer Networks & Protocols',
      'Software Architecture & Design',
    ],
    honors: [
      "Dean's Honor List (All Semesters)",
      'Department Academic Excellence Award in Systems Programming',
      'Undergraduate Research Fellow in Distributed Computing',
    ],
  },
];

export const CERTIFICATE_DATA: readonly CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'AWS Certified Solutions Architect — Associate',
    issuer: 'Amazon Web Services (AWS)',
    issueDate: '2024 — Active',
    credentialId: 'AWS-ASA-948102',
    verifyUrl: 'https://aws.amazon.com/verification',
    status: 'Verified Active',
  },
  {
    id: 'cert-2',
    title: 'Certified Kubernetes Administrator (CKA)',
    issuer: 'Cloud Native Computing Foundation (CNCF)',
    issueDate: 'Q3 2026 Targeted',
    status: 'In Progress / Roadmap',
  },
];

export const HACKATHON_DATA: readonly HackathonItem[] = [
  {
    id: 'hack-1',
    title: 'Global Systems Hackathon 2025',
    organizer: 'Tech Infrastructure Foundation',
    award: '1st Place Winner',
    date: 'OCTOBER 2025',
    projectTitle: 'Zero-Copy Log Streamer',
    summary:
      'Engineered a lock-free distributed log streaming daemon processing multi-gigabit workloads with sub-millisecond propagation latency.',
    repoUrl: 'https://github.com',
  },
];

export const ACHIEVEMENT_DATA: readonly AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Open Source Systems Fellow',
    organization: 'Global OSS Infrastructure Initiative',
    date: '2024',
    description:
      'Recognized for high-impact performance optimization contributions to core distributed consensus and storage engine libraries.',
  },
];
