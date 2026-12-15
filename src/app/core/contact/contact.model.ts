export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export interface ContactReceipt {
  id: string;
  receivedAt: string;
}

export interface StoredContactMessage extends ContactMessage, ContactReceipt {
  read: boolean;
}
