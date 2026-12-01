import { jsPDF } from 'jspdf';

// Shared helpers for the "set consultant password" flows (training promote,
// consultant password edit): random password generator + credentials PDF.

export function generateRandomPassword(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  let pwd = '';
  for (let i = 0; i < 12; i++) pwd += chars[Math.floor(Math.random() * chars.length)];
  return pwd + '1A';
}

export function downloadCredentialsPDF(name: string, email: string, password: string) {
  const doc = new jsPDF();
  const pageW = doc.internal.pageSize.getWidth();

  // Header bar
  doc.setFillColor(26, 65, 46);
  doc.rect(0, 0, pageW, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('GCMC', pageW / 2, 18, { align: 'center' });
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text('Consultant Account Credentials', pageW / 2, 28, { align: 'center' });

  // Body
  doc.setTextColor(40, 40, 40);
  let y = 60;
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('Consultant Account Details', 20, y);
  y += 12;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text(`Name: ${name}`, 20, y); y += 8;
  doc.text(`Email: ${email}`, 20, y); y += 8;
  doc.text(`Password: ${password}`, 20, y); y += 16;

  doc.setFontSize(10);
  doc.setTextColor(120, 120, 120);
  doc.text('Please log in and change your password after first login.', 20, y); y += 8;
  doc.text('Login URL: ' + (typeof window !== 'undefined' ? window.location.origin + '/login' : '/login'), 20, y);

  // Footer bar
  const pageH = doc.internal.pageSize.getHeight();
  doc.setFillColor(193, 155, 74);
  doc.rect(0, pageH - 12, pageW, 12, 'F');

  doc.save(`GCMC-Credentials-${name.replace(/\s+/g, '-')}.pdf`);
}
