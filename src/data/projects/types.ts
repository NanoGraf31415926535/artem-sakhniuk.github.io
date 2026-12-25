export interface Project {
  id: string;
  logo: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  summary: string;
  highlights: string[];
  links?: { label: string; url: string }[];
  tags: string[];
  ceo?: {
    name: string;
    role: string;
  };
}
