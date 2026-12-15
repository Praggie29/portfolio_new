import {
  Cloud,
  Code2,
  Cpu,
  Layers,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  type LucideProps,
} from 'lucide-react';
import type { IconKey } from '../data/portfolio';

interface IconMapperProps extends LucideProps {
  name: IconKey;
}

export function IconMapper({ name, ...props }: IconMapperProps) {
  switch (name) {
    case 'code':
      return <Code2 {...props} />;
    case 'server':
      return <Server {...props} />;
    case 'cloud':
      return <Cloud {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'terminal':
      return <Terminal {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    default:
      return <Code2 {...props} />;
  }
}
