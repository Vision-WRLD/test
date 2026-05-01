import { CheckCircle } from 'lucide-react';

interface ToastProps {
  message: string;
}

export default function Toast({ message }: ToastProps) {
  return (
    <div className="toast">
      <CheckCircle size={16} color="#c9a96e" style={{ flexShrink: 0 }} />
      <span style={{
        fontFamily: 'Montserrat, sans-serif',
        fontSize: '0.72rem',
        color: '#e8e0d0',
        letterSpacing: '0.05em',
      }}>
        {message}
      </span>
    </div>
  );
}
