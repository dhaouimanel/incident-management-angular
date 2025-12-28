export interface Incident {
  title: string;
  description: string;
  location: string;
  status: 'open' | 'in_progress' | 'closed';
  createdAt: Date;
  reportedBy: string;
  
}
