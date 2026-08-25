import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { StoryboardProject } from '../types';

export function exportToJson(project: StoryboardProject): void {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(project, null, 2));
  const downloadAnchor = document.createElement('a');
  const sanitizedTitle = (project.metadata.title || 'animstory_storyboard')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_')
    .replace(/_+/g, '_');
  
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `${sanitizedTitle}_storyboard.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function exportToPdf(project: StoryboardProject): void {
  // Use landscape for detailed multi-column shot breakdown table
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Header Banner Background
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, pageWidth, 28, 'F');

  // Brand & Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('ANIMSTORY MAKER', 14, 11);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text('AI Storyboard & Video Prompt Production Sheet (Gemini 2.5 Flash)', 14, 18);

  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text(`Generated: ${new Date(project.createdAt).toLocaleDateString()} | Target AI: ${project.targetAiModel}`, pageWidth - 14, 11, { align: 'right' });
  doc.text(`Style: ${project.styleName} | Ratio: ${project.aspectRatio}`, pageWidth - 14, 18, { align: 'right' });

  // Story Overview Card
  let currentY = 34;

  doc.setFillColor(248, 250, 252); // slate-50
  doc.setDrawColor(226, 232, 240); // slate-200
  doc.roundedRect(14, currentY, pageWidth - 28, 25, 2, 2, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text(project.metadata.title.toUpperCase(), 18, currentY + 6);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(71, 85, 105);
  const loglineLines = doc.splitTextToSize(`"${project.metadata.logline}"`, pageWidth - 36);
  doc.text(loglineLines, 18, currentY + 11);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`Genre: ${project.metadata.genre}  |  Mood: ${project.metadata.moodTheme}  |  Est. Duration: ${project.metadata.totalDuration}  |  BGM: ${project.metadata.suggestedBGM}`, 18, currentY + 20);

  currentY += 30;

  // Prepare table data
  const tableHeaders = [
    ['Shot / Time', 'Narasi & Dialog', 'Deskripsi Visual', 'Kamera & Lighting', 'Optimized Image-to-Video AI Prompt', 'Audio / SFX']
  ];

  const tableRows = project.scenes.map((scene) => [
    `#${scene.shotNumber}\n${scene.shotTitle}\n[${scene.timestamp}]\n(${scene.durationSeconds}s)`,
    scene.narrationDialogue,
    scene.visualDescription,
    scene.cameraLighting,
    scene.imageToVideoPrompt,
    scene.audioSFX
  ]);

  autoTable(doc, {
    startY: currentY,
    head: tableHeaders,
    body: tableRows,
    margin: { left: 14, right: 14, bottom: 16 },
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 7.5,
      cellPadding: 3,
      overflow: 'linebreak',
      textColor: [30, 41, 59],
      lineColor: [226, 232, 240],
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: [30, 41, 59], // slate-800
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
      halign: 'left',
    },
    columnStyles: {
      0: { cellWidth: 28, fontStyle: 'bold', fillColor: [241, 245, 249] }, // Shot column
      1: { cellWidth: 42 }, // Narasi
      2: { cellWidth: 54 }, // Deskripsi Visual
      3: { cellWidth: 44 }, // Kamera & Lighting
      4: { cellWidth: 65, fontStyle: 'italic', textColor: [15, 23, 42] }, // Video Prompt
      5: { cellWidth: 36, textColor: [100, 116, 139] }, // Audio
    },
    didDrawPage: (data) => {
      // Footer page numbers
      const str = `Page ${doc.getNumberOfPages()} | AnimStory Maker • Cloudflare Workers & Gemini 2.5 Flash`;
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184);
      doc.text(str, pageWidth / 2, pageHeight - 8, { align: 'center' });
    }
  });

  const sanitizedTitle = (project.metadata.title || 'animstory_storyboard')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_')
    .replace(/_+/g, '_');
  
  doc.save(`${sanitizedTitle}_storyboard.pdf`);
}

export function exportToMarkdown(project: StoryboardProject): void {
  let md = `# ${project.metadata.title}\n\n`;
  md += `> **Logline:** ${project.metadata.logline}\n\n`;
  md += `- **Animation Style:** ${project.styleName}\n`;
  md += `- **Target AI Generator:** ${project.targetAiModel}\n`;
  md += `- **Aspect Ratio:** ${project.aspectRatio}\n`;
  md += `- **Genre & Mood:** ${project.metadata.genre} (${project.metadata.moodTheme})\n`;
  md += `- **Total Duration:** ${project.metadata.totalDuration}\n`;
  md += `- **Director Notes:** ${project.metadata.directorNotes}\n\n`;
  md += `---\n\n## Storyboard Shots Table\n\n`;

  project.scenes.forEach((scene) => {
    md += `### Shot ${scene.shotNumber}: ${scene.shotTitle} (${scene.timestamp} - ${scene.durationSeconds}s)\n\n`;
    md += `**🗣️ Narasi / Dialog:**\n${scene.narrationDialogue}\n\n`;
    md += `**🎨 Deskripsi Visual:**\n${scene.visualDescription}\n\n`;
    md += `**🎥 Kamera & Lighting:**\n${scene.cameraLighting}\n\n`;
    md += `**🎬 Optimized Image-to-Video Prompt:**\n\`\`\`\n${scene.imageToVideoPrompt}\n\`\`\`\n\n`;
    md += `**🔊 Audio & SFX:**\n${scene.audioSFX}\n\n`;
    md += `---\n\n`;
  });

  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${project.metadata.title.toLowerCase().replace(/\s+/g, '_')}_script.md`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
  } else {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      textArea.remove();
      return Promise.resolve(true);
    } catch {
      textArea.remove();
      return Promise.resolve(false);
    }
  }
}
