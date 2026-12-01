import DOMPurify from 'dompurify';

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Converts basic markdown-like AI text into HTML and strictly sanitizes it with DOMPurify.
 */
export function formatAndSanitizeAiText(rawText) {
  if (typeof rawText !== 'string') return '';

  const escaped = escapeHtml(rawText.trim());
  const lines = escaped.split(/\r?\n/);
  const htmlParts = [];
  let inList = false;

  for (const line of lines) {
    const trimmed = line.trim();
    const bulletMatch = trimmed.match(/^[-*•]\s+(.+)$/);

    if (bulletMatch) {
      if (!inList) {
        htmlParts.push('<ul class="list-disc pl-4 space-y-1 my-1.5">');
        inList = true;
      }
      htmlParts.push(`<li>${applyInlineFormatting(bulletMatch[1])}</li>`);
    } else {
      if (inList) {
        htmlParts.push('</ul>');
        inList = false;
      }
      if (trimmed.length === 0) {
        htmlParts.push('<div class="h-1.5"></div>');
      } else {
        htmlParts.push(`<p class="leading-relaxed">${applyInlineFormatting(trimmed)}</p>`);
      }
    }
  }

  if (inList) {
    htmlParts.push('</ul>');
  }

  return DOMPurify.sanitize(htmlParts.join(''), {
    ALLOWED_TAGS: ['p', 'ul', 'li', 'strong', 'em', 'code', 'div', 'br'],
    ALLOWED_ATTR: ['class'],
  });
}

function applyInlineFormatting(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-white">$1</strong>')
    .replace(
      /`([^`]+)`/g,
      '<code class="px-1.5 py-0.5 rounded bg-slate-800/90 text-cyan-300 text-xs font-mono">$1</code>'
    );
}
