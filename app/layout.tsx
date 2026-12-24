
import type { Metadata } from 'next';
import '@fontsource-variable/montserrat';
import './globals.css';

export const metadata: Metadata = {
  title: 'AnotherRobot',
  description: 'Games, thoughts, tech, and little adventures from a friendly robot-brained human.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ '--font-sans': '"Montserrat Variable"' } as React.CSSProperties}>
        {children}
      </body>
    </html>
  );
}
