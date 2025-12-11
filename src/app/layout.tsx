import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Flight Scheduler - LATAM Airlines',
    description: 'Agenda interactiva para gestión de vuelos de equipos de rampa',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="es">
            <body className="antialiased">{children}</body>
        </html>
    );
}
