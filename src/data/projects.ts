export const githubProfile = 'https://github.com/K-arimaaa'

type Project = {
  title: string
  description?: string
  tags?: string[]
  repo?: string
  featured?: boolean
  caseStudy?: boolean
}

export const projects: Project[] = [
  {
    title: 'BUP MediConnect',
    description: 'A full-stack management system for the BUP medical center. Patients can book appointments, while medical staff manage consultations, digital prescriptions, and dispensary stock.',
    tags: ['React', 'Vite', 'Bootstrap 5', 'Flask', 'PostgreSQL'],
    repo: 'BUP_MediConnect-A_Digital_Healthcare_System',
    featured: true,
  },
  {
    title: 'MeritSphere',
    description: 'A scholarship discovery and application platform. Students can compare opportunities, check eligibility, track application readiness and deadlines, and reuse documents from a central vault.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Prisma', 'SQLite'],
    repo: 'MeritSphere_Next-Gen-Scholarship-Management-System',
    featured: true,
  },
  {
    title: 'CPU Scheduling Simulator',
    description: 'Enter your own processes and compare FCFS, SJF, SRTF, Priority, and Round Robin. Animated Gantt charts, a ready-queue timeline, and metrics show how each algorithm affects waiting time and CPU utilization.',
    tags: ['Python', 'Flask', 'JavaScript', 'Data Visualization'],
    repo: 'OSProject_CPUScheduling',
  },
  {
    title: 'CrisisAssist',
    description: 'A BUP database lab project for coordinating alerts, shelters, donations, and rescue teams through role-based dashboards. The case study includes the interface and a normalized MySQL schema; the original source is unavailable.',
    tags: ['Flask', 'MySQL', 'Database Design', 'Case Study'],
    repo: 'CrisisAssist-Disaster-Recovery-Crisis-management-System-DBMS-Project-',
    caseStudy: true,
  },
  {
    title: 'Audio Noise Reduction',
    description: 'A MATLAB experiment that uses a sixth-order Butterworth low-pass filter to reduce added Gaussian noise. It compares waveforms and filter response, reports SNR, MSE, and PSNR, and exports the filtered WAV file.',
    tags: ['MATLAB', 'Signal Processing Toolbox', 'IIR Filter'],
    repo: 'DSP_Project-IIR-Filter-Design-',
  },
  {
    title: 'TuneWave',
    description: 'A responsive music discovery mini-project with featured tracks, trending artists, and dedicated album and playlist pages. It uses Bootstrap’s grid and interactive play buttons to explore the catalogue.',
    tags: ['Bootstrap 5', 'HTML', 'CSS', 'JavaScript'],
    repo: 'TuneWave-Responsive-Music-Platform',
  },
]
