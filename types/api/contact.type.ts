export type ContactRequest = {
  name: string;
  email: string;
  services: string[];
  message: string;
  /** Honeypot: always empty for genuine submissions. */
  subject: string;
};

export type ContactResponse = {
  message: string;
};
