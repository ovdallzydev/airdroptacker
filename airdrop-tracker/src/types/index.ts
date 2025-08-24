export type Airdrop = {
  id: string;
  project_name: string;
  link: string | null;
  reward: string | null;
  deadline: string | null;
  status: 'Belum Dikerjakan' | 'Proses' | 'Selesai' | 'Expired';
  created_at: string;
};