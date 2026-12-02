import { appleIcon } from '@/lib/og';

// Généré une fois au build : exporté en fichier statique « apple-touch-icon.png ».
export const dynamic = 'force-static';

export function GET() {
  return appleIcon();
}
