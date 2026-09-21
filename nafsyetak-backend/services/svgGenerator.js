/**
 * SVG Generator for Infographics and Mood Visualizations
 * Creates beautiful, calming SVG graphics for mental health content
 */

class SVGGenerator {
    /**
     * Generate an infographic SVG from structured content
     */
    generateInfographic(content) {
        const { title, sections, tips } = content;
        const width = 800;
        const height = 600;
        const padding = 40;

        let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;

        // Background gradient
        svg += `<defs>
      <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#e0f2fe;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#ddd6fe;stop-opacity:1" />
      </linearGradient>
    </defs>`;
        svg += `<rect width="${width}" height="${height}" fill="url(#bgGradient)" rx="20"/>`;

        let yPos = padding + 30;

        // Title
        svg += `<text x="${width / 2}" y="${yPos}" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#1e293b" text-anchor="middle">${this.escapeXml(title)}</text>`;
        yPos += 60;

        // Sections
        sections.forEach((section, idx) => {
            if (yPos > height - 100) return; // Prevent overflow

            // Section heading
            svg += `<text x="${padding}" y="${yPos}" font-family="Arial, sans-serif" font-size="20" font-weight="600" fill="#475569">${this.escapeXml(section.heading)}</text>`;
            yPos += 35;

            // Section points
            section.points.forEach((point, pIdx) => {
                if (yPos > height - 80) return;
                const circleX = padding + 10;
                const circleY = yPos - 8;
                const colors = ['#60a5fa', '#34d399', '#fbbf24', '#f87171', '#a78bfa'];
                const color = colors[pIdx % colors.length];

                svg += `<circle cx="${circleX}" cy="${circleY}" r="5" fill="${color}"/>`;
                svg += `<text x="${padding + 25}" y="${yPos}" font-family="Arial, sans-serif" font-size="16" fill="#334155">${this.escapeXml(this.truncate(point, 80))}</text>`;
                yPos += 28;
            });

            yPos += 20;
        });

        // Tips section at bottom
        if (tips && tips.length > 0 && yPos < height - 60) {
            yPos = height - 60;
            svg += `<rect x="${padding}" y="${yPos - 10}" width="${width - padding * 2}" height="50" fill="#f1f5f9" rx="10" opacity="0.8"/>`;
            svg += `<text x="${padding + 10}" y="${yPos + 10}" font-family="Arial, sans-serif" font-size="14" font-weight="600" fill="#64748b">💡 Tip: ${this.escapeXml(this.truncate(tips[0], 90))}</text>`;
        }

        svg += `</svg>`;
        return svg;
    }

    /**
     * Generate mood-based visualization SVG
     */
    generateMoodVisualization(mood, message) {
        const moodConfig = {
            happy: { colors: ['#fef3c7', '#fde68a', '#fcd34d'], emoji: '😊', title: 'Joyful Energy' },
            anxious: { colors: ['#dbeafe', '#bfdbfe', '#93c5fd'], emoji: '🌊', title: 'Calm Waters' },
            stressed: { colors: ['#fce7f3', '#fbcfe8', '#f9a8d4'], emoji: '🌸', title: 'Gentle Peace' },
            overwhelmed: { colors: ['#e0e7ff', '#c7d2fe', '#a5b4fc'], emoji: '🌙', title: 'Quiet Serenity' },
            hopeful: { colors: ['#d1fae5', '#a7f3d0', '#6ee7b7'], emoji: '🌱', title: 'Growing Hope' },
            default: { colors: ['#e0f2fe', '#bae6fd', '#7dd3fc'], emoji: '✨', title: 'Peaceful Moment' }
        };

        const config = moodConfig[mood] || moodConfig.default;
        const width = 600;
        const height = 400;

        let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;

        // Background gradient
        svg += `<defs>
      <radialGradient id="moodGradient">
        <stop offset="0%" style="stop-color:${config.colors[0]};stop-opacity:1" />
        <stop offset="50%" style="stop-color:${config.colors[1]};stop-opacity:1" />
        <stop offset="100%" style="stop-color:${config.colors[2]};stop-opacity:1" />
      </radialGradient>
    </defs>`;
        svg += `<rect width="${width}" height="${height}" fill="url(#moodGradient)" rx="15"/>`;

        // Decorative circles
        svg += `<circle cx="100" cy="80" r="60" fill="white" opacity="0.3"/>`;
        svg += `<circle cx="500" cy="320" r="80" fill="white" opacity="0.25"/>`;
        svg += `<circle cx="300" cy="200" r="40" fill="white" opacity="0.2"/>`;

        // Emoji and title
        svg += `<text x="${width / 2}" y="120" font-size="60" text-anchor="middle">${config.emoji}</text>`;
        svg += `<text x="${width / 2}" y="170" font-family="Arial, sans-serif" font-size="32" font-weight="bold" fill="#1e293b" text-anchor="middle">${config.title}</text>`;

        // Message
        const words = message.split(' ');
        let line = '';
        let lineY = 230;
        const maxWidth = width - 80;

        words.forEach((word, idx) => {
            const testLine = line + word + ' ';
            const testWidth = testLine.length * 8; // Rough estimate

            if (testWidth > maxWidth && line !== '') {
                svg += `<text x="${width / 2}" y="${lineY}" font-family="Arial, sans-serif" font-size="18" fill="#334155" text-anchor="middle">${this.escapeXml(line.trim())}</text>`;
                line = word + ' ';
                lineY += 28;
            } else {
                line = testLine;
            }
        });

        if (line.trim()) {
            svg += `<text x="${width / 2}" y="${lineY}" font-family="Arial, sans-serif" font-size="18" fill="#334155" text-anchor="middle">${this.escapeXml(line.trim())}</text>`;
        }

        svg += `</svg>`;
        return svg;
    }

    /**
     * Generate wellness tips card SVG
     */
    generateTipsCard(tips) {
        const width = 700;
        const height = Math.max(400, tips.length * 70 + 120);

        let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;

        // Background
        svg += `<defs>
      <linearGradient id="tipsGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#f0fdf4;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#dbeafe;stop-opacity:1" />
      </linearGradient>
    </defs>`;
        svg += `<rect width="${width}" height="${height}" fill="url(#tipsGradient)" rx="20"/>`;

        // Title
        svg += `<text x="50" y="60" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#065f46">💚 Wellness Tips</text>`;

        let yPos = 120;
        const icons = ['🌟', '🌿', '💪', '🧘', '✨'];

        tips.forEach((tip, idx) => {
            const icon = icons[idx % icons.length];

            // Tip card
            svg += `<rect x="40" y="${yPos - 35}" width="${width - 80}" height="60" fill="white" rx="10" opacity="0.9"/>`;
            svg += `<text x="60" y="${yPos - 8}" font-size="24">${icon}</text>`;
            svg += `<text x="100" y="${yPos}" font-family="Arial, sans-serif" font-size="16" fill="#1e293b">${this.escapeXml(this.truncate(tip, 85))}</text>`;

            yPos += 70;
        });

        svg += `</svg>`;
        return svg;
    }

    /**
     * Escape XML special characters
     */
    escapeXml(text) {
        if (!text) return '';
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    }

    /**
     * Truncate text to max length
     */
    truncate(text, maxLength) {
        if (!text) return '';
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
    }
}

module.exports = new SVGGenerator();
