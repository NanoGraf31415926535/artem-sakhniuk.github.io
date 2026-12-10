export interface Project {
  id: string;
  logo: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
  ceo?: {
    name: string;
    role: string;
  };
}
