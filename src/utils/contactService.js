const REQUEST_TIMEOUT_MS = 12000;

export function getContactEndpoint() {
  const raw = import.meta.env.VITE_CONTACT_ENDPOINT;
  return typeof raw === 'string' && raw.trim().length > 0 ? raw.trim() : null;
}

/**
 * Sends a validated client enquiry to the configured backend endpoint.
 * Never fakes success when no endpoint is configured.
 *
 * Returns:
 *   { status: 'sent', message }
 *   { status: 'unconfigured', message }
 *   { status: 'error', message }
 */
export async function submitEnquiry(payload) {
  const endpoint = getContactEndpoint();

  if (!endpoint) {
    return {
      status: 'unconfigured',
      message:
        'No backend email or API endpoint is configured yet, so this enquiry has not been delivered. Copy the formatted enquiry below or configure VITE_CONTACT_ENDPOINT in your environment.',
    };
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
        source: 'portfolio-contact-form',
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      let serverDetail = '';
      try {
        const data = await response.json();
        serverDetail = typeof data?.message === 'string' ? data.message : '';
      } catch {
        serverDetail = '';
      }
      return {
        status: 'error',
        message:
          serverDetail ||
          `The server could not process your enquiry (HTTP ${response.status}). Please try again later.`,
      };
    }

    return {
      status: 'sent',
      message: 'Your enquiry has been received by the configured endpoint. Thank you for reaching out.',
    };
  } catch (err) {
    const timedOut = err instanceof DOMException && err.name === 'AbortError';
    return {
      status: 'error',
      message: timedOut
        ? 'The request timed out before the server confirmed delivery. Please try again.'
        : 'Unable to reach the configured backend endpoint. Check your connection and try again.',
    };
  } finally {
    window.clearTimeout(timer);
  }
}
