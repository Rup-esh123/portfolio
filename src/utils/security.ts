const ALLOWED_IMAGE_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const ALLOWED_DOC_MIME = new Set(['application/pdf']);

const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'pdf']);

const DEFAULT_MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

/**
 * Validates URLs against an explicit protocol allowlist to prevent
 * javascript:, vbscript:, or data:text/html XSS vectors.
 */
export function sanitizeSafeUrl(
  rawUrl?: string | null,
  options: { allowBlob?: boolean } = {}
): string | undefined {
  if (!rawUrl || typeof rawUrl !== 'string') return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  // Allow safe root-relative paths (e.g. /resume, /projects/dhruva), disallow protocol-relative //
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  // Allow safe hash anchors
  if (trimmed.startsWith('#')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();

    if (protocol === 'https:' || protocol === 'http:' || protocol === 'mailto:') {
      return trimmed;
    }

    if (options.allowBlob && protocol === 'blob:') {
      return trimmed;
    }

    return undefined;
  } catch {
    return undefined;
  }
}

/**
 * Validates uploaded files for MIME type, extension, and size.
 * Intentionally excludes SVG/HTML to prevent stored XSS on public storage URLs.
 */
export function validateUploadFile(
  file: File,
  maxBytes: number = DEFAULT_MAX_UPLOAD_BYTES
): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'No file selected.' };
  }

  if (file.size <= 0) {
    return { valid: false, error: 'Uploaded file is empty.' };
  }

  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024));
    return { valid: false, error: `File size exceeds the ${maxMb} MB limit.` };
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return {
      valid: false,
      error: 'Unsupported file extension. Allowed: JPG, PNG, WEBP, GIF, PDF.',
    };
  }

  const mime = (file.type || '').toLowerCase();
  const isAllowedMime = ALLOWED_IMAGE_MIME.has(mime) || ALLOWED_DOC_MIME.has(mime);
  if (mime && !isAllowedMime) {
    return {
      valid: false,
      error: 'Unsupported file type. Allowed: JPEG, PNG, WEBP, GIF images and PDF documents.',
    };
  }

  return { valid: true };
}

/**
 * Sanitizes storage folder names to prevent directory traversal.
 */
export function sanitizeStorageFolder(folder: string): string {
  const cleaned = folder.replace(/[^a-zA-Z0-9_-]/g, '');
  return cleaned || 'uploads';
}

/**
 * Races an async/thenable operation against a timeout so stalled network calls
 * fail gracefully instead of hanging the UI indefinitely.
 */
export function withTimeout<T>(
  promise: PromiseLike<T>,
  ms: number = 6000,
  label: string = 'Request'
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${ms}ms`));
    }, ms);

    Promise.resolve(promise).then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}
