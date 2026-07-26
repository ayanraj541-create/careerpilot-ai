// PDF Resume Exporter using Native Browser Printing API

export function exportResumeToPDF(resumeElementId, filename = 'CareerPilot_Resume.pdf') {
  const element = document.getElementById(resumeElementId);
  if (!element) {
    alert('Resume preview element not found.');
    return;
  }

  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>${filename}</title>
      <style>
        body { font-family: 'Inter', Arial, sans-serif; padding: 40px; color: #111; line-height: 1.5; }
        h1 { font-size: 24px; margin-bottom: 4px; border-bottom: 2px solid #333; padding-bottom: 8px; }
        .contact-info { font-size: 13px; color: #555; margin-bottom: 20px; }
        .section-title { font-size: 16px; text-transform: uppercase; font-weight: bold; margin-top: 20px; margin-bottom: 10px; border-bottom: 1px solid #ddd; padding-bottom: 4px; color: #4F46E5; }
        .job-title { font-size: 14px; font-weight: bold; display: flex; justify-content: space-between; }
        .job-company { font-style: italic; color: #444; font-size: 13px; margin-bottom: 6px; }
        ul { margin-top: 4px; padding-left: 20px; font-size: 13px; }
        li { margin-bottom: 4px; }
        .skills-tag { display: inline-block; background: #f0f4ff; border: 1px solid #c7d2fe; padding: 3px 8px; border-radius: 4px; font-size: 12px; margin-right: 6px; margin-bottom: 6px; }
        @media print { body { padding: 0; } }
      </style>
    </head>
    <body>
      ${element.innerHTML}
    </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  setTimeout(() => {
    printWindow.print();
    printWindow.close();
  }, 300);
}
