import { ContactRequest } from '@/types/api/contact.type';

export type ContactThankYouProps = Omit<ContactRequest, 'subject'> & {
  title: string;
};
