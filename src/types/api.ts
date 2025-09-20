// ============== USER & AUTH TYPES ==============

export const UserRole = {
  ADMIN: 'ADMIN',
  SUPERVISOR: 'SUPERVISOR', 
  MANAGER: 'MANAGER',
  AGENT: 'AGENT'
} as const;

export type UserRole = typeof UserRole[keyof typeof UserRole];

export const UserStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  SUSPENDED: 'SUSPENDED'
} as const;

export type UserStatus = typeof UserStatus[keyof typeof UserStatus];

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: UserStatus;
  isActive: boolean;
  isEmailVerified: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// ============== CONTACT TYPES ==============

export const ContactStatus = {
  ACTIVE: 'ACTIVE',
  BLOCKED: 'BLOCKED',
  OPTED_OUT: 'OPTED_OUT'
} as const;

export type ContactStatus = typeof ContactStatus[keyof typeof ContactStatus];

export interface Contact {
  id: string;
  waId: string; // WhatsApp ID
  name: string;
  phone?: string;
  email?: string;
  tags: string[];
  attributes: Record<string, any>;
  status: ContactStatus;
  lastContactAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ============== CONVERSATION TYPES ==============

export const ConversationStatus = {
  OPEN: 'OPEN',
  CLOSED: 'CLOSED',
  PENDING: 'PENDING'
} as const;

export type ConversationStatus = typeof ConversationStatus[keyof typeof ConversationStatus];

export const ConversationPriority = {
  LOW: 'LOW',
  NORMAL: 'NORMAL',
  HIGH: 'HIGH',
  URGENT: 'URGENT'
} as const;

export type ConversationPriority = typeof ConversationPriority[keyof typeof ConversationPriority];

export interface Conversation {
  id: string;
  contactId: string;
  assignedToUserId?: string;
  lastMessageAt?: Date;
  status: ConversationStatus;
  priority: ConversationPriority;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
  
  // Relaciones
  contact?: Contact;
  assignedTo?: User;
  lastMessage?: Message;
}

// ============== MESSAGE TYPES ==============

export const MessageDirection = {
  INBOUND: 'INBOUND',
  OUTBOUND: 'OUTBOUND'
} as const;

export type MessageDirection = typeof MessageDirection[keyof typeof MessageDirection];

export const MessageType = {
  TEXT: 'TEXT',
  IMAGE: 'IMAGE',
  VIDEO: 'VIDEO',
  AUDIO: 'AUDIO',
  DOCUMENT: 'DOCUMENT',
  LOCATION: 'LOCATION',
  CONTACT: 'CONTACT',
  TEMPLATE: 'TEMPLATE',
  INTERACTIVE: 'INTERACTIVE'
} as const;

export type MessageType = typeof MessageType[keyof typeof MessageType];

export const MessageStatus = {
  QUEUED: 'QUEUED',
  SENT: 'SENT',
  DELIVERED: 'DELIVERED',
  READ: 'READ',
  FAILED: 'FAILED'
} as const;

export type MessageStatus = typeof MessageStatus[keyof typeof MessageStatus];

export interface Message {
  id: string;
  conversationId: string;
  direction: MessageDirection;
  type: MessageType;
  status: MessageStatus;
  body: Record<string, any>; // Contenido del mensaje (texto, media, etc.)
  providerMessageId?: string;
  errorMessage?: string;
  sentAt?: Date;
  deliveredAt?: Date;
  readAt?: Date;
  createdAt: Date;
  
  // Relaciones
  conversation?: Conversation;
  attachments?: Attachment[];
}

// ============== TEMPLATE TYPES ==============

export const TemplateStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED'
} as const;

export type TemplateStatus = typeof TemplateStatus[keyof typeof TemplateStatus];

export const TemplateCategory = {
  AUTHENTICATION: 'AUTHENTICATION',
  MARKETING: 'MARKETING',
  UTILITY: 'UTILITY'
} as const;

export type TemplateCategory = typeof TemplateCategory[keyof typeof TemplateCategory];

export interface Template {
  id: string;
  name: string;
  category: TemplateCategory;
  language: string;
  status: TemplateStatus;
  components: Record<string, any>;
  whatsappTemplateId?: string;
  createdAt: Date;
  updatedAt: Date;
}

// ============== CAMPAIGN TYPES ==============

export const CampaignStatus = {
  DRAFT: 'DRAFT',
  SCHEDULED: 'SCHEDULED',
  RUNNING: 'RUNNING',
  PAUSED: 'PAUSED',
  COMPLETED: 'COMPLETED',
  FAILED: 'FAILED',
  CANCELLED: 'CANCELLED'
} as const;

export type CampaignStatus = typeof CampaignStatus[keyof typeof CampaignStatus];

export const CampaignType = {
  TEMPLATE: 'TEMPLATE',
  TEXT: 'TEXT'
} as const;

export type CampaignType = typeof CampaignType[keyof typeof CampaignType];

export interface Campaign {
  id: string;
  name: string;
  description?: string;
  type: CampaignType;
  templateId?: string;
  message?: Record<string, any>;
  status: CampaignStatus;
  scheduledAt?: Date;
  startedAt?: Date;
  completedAt?: Date;
  totalTargets: number;
  sentCount: number;
  deliveredCount: number;
  readCount: number;
  failedCount: number;
  createdAt: Date;
  updatedAt: Date;
  
  // Relaciones
  template?: Template;
  contacts?: CampaignContact[];
}

export const CampaignContactStatus = {
  QUEUED: 'QUEUED',
  SENT: 'SENT',
  DELIVERED: 'DELIVERED',
  READ: 'READ',
  FAILED: 'FAILED'
} as const;

export type CampaignContactStatus = typeof CampaignContactStatus[keyof typeof CampaignContactStatus];

export interface CampaignContact {
  id: string;
  campaignId: string;
  contactId: string;
  status: CampaignContactStatus;
  sentAt?: Date;
  deliveredAt?: Date;
  readAt?: Date;
  errorMessage?: string;
  
  // Relaciones
  campaign?: Campaign;
  contact?: Contact;
}

// ============== ATTACHMENT TYPES ==============

export const AttachmentType = {
  IMAGE: 'IMAGE',
  VIDEO: 'VIDEO',
  AUDIO: 'AUDIO',
  DOCUMENT: 'DOCUMENT'
} as const;

export type AttachmentType = typeof AttachmentType[keyof typeof AttachmentType];

export interface Attachment {
  id: string;
  messageId: string;
  type: AttachmentType;
  fileName: string;
  fileSize: number;
  mimeType: string;
  url: string;
  thumbnailUrl?: string;
  createdAt: Date;
  
  // Relaciones
  message?: Message;
}

// ============== WEBHOOK TYPES ==============

export const WebhookEventType = {
  MESSAGE_RECEIVED: 'MESSAGE_RECEIVED',
  MESSAGE_STATUS: 'MESSAGE_STATUS',
  TEMPLATE_STATUS: 'TEMPLATE_STATUS'
} as const;

export type WebhookEventType = typeof WebhookEventType[keyof typeof WebhookEventType];

export const WebhookProcessingStatus = {
  PENDING: 'PENDING',
  PROCESSED: 'PROCESSED',
  FAILED: 'FAILED'
} as const;

export type WebhookProcessingStatus = typeof WebhookProcessingStatus[keyof typeof WebhookProcessingStatus];

export interface WebhookLog {
  id: string;
  eventType: WebhookEventType;
  payload: Record<string, any>;
  status: WebhookProcessingStatus;
  processedAt?: Date;
  errorMessage?: string;
  createdAt: Date;
}

// ============== API RESPONSE TYPES ==============

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
  details?: any;
}

// ============== WEBSOCKET EVENT TYPES ==============

export interface WebSocketEvent<T = any> {
  event: string;
  data: T;
  timestamp: Date;
}

export interface MessageEvent {
  message: Message;
  conversation: Conversation;
}

export interface ConversationEvent {
  conversation: Conversation;
  action: 'assigned' | 'unassigned' | 'status_changed';
}

export interface CampaignEvent {
  campaign: Campaign;
  progress: {
    total: number;
    sent: number;
    delivered: number;
    failed: number;
    percentage: number;
  };
}

export interface SystemNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

// ============== FORM/DTO TYPES ==============

export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: UserRole;
}

export interface SendMessageForm {
  conversationId: string;
  type: MessageType;
  body: Record<string, any>;
  attachments?: File[];
}

export interface CreateCampaignForm {
  name: string;
  description?: string;
  type: CampaignType;
  templateId?: string;
  message?: Record<string, any>;
  contactIds: string[];
  scheduledAt?: Date;
}

export interface CreateContactForm {
  waId: string;
  name: string;
  phone?: string;
  email?: string;
  tags?: string[];
  attributes?: Record<string, any>;
}

// ============== FILTERS/QUERY TYPES ==============

export interface ConversationFilters {
  status?: ConversationStatus;
  assignedToUserId?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface MessageFilters {
  conversationId: string;
  direction?: MessageDirection;
  type?: MessageType;
  startDate?: Date;
  endDate?: Date;
  page?: number;
  limit?: number;
}

export interface ContactFilters {
  status?: ContactStatus;
  tags?: string[];
  search?: string;
  page?: number;
  limit?: number;
}

export interface CampaignFilters {
  status?: CampaignStatus;
  type?: CampaignType;
  search?: string;
  page?: number;
  limit?: number;
}