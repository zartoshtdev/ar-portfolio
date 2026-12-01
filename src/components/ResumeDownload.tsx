import { usePortfolio } from '../context/PortfolioContext';
import Icon from './Icon';

const RESUME_FILE = '/resume/Amir-Mohammad-Amani-Resume-FA.pdf';

export default function ResumeDownload() {
  const { lang } = usePortfolio();
  const fa = lang === 'fa';

  return (
    <a
      className="ar-resume-download"
      href={RESUME_FILE}
      download="Amir-Mohammad-Amani-Resume-FA.pdf"
      dir={fa ? 'rtl' : 'ltr'}
      aria-label={
        fa
          ? 'دانلود رزومه فارسی با فرمت PDF'
          : 'Download Persian resume as PDF'
      }
    >
      <Icon name="download" size={20}/>

      <span className="ar-resume-download-text">
        {fa ? 'دانلود رزومه' : 'Download Resume'}
      </span>

      <span className="ar-resume-format" dir="ltr">
        PDF / FA
      </span>
    </a>
  );
}