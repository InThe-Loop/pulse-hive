import {
    ConflictException,
    Injectable,
    NotFoundException,
    BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { RecordInboundMessageDto } from './dto/record-inbound-message.dto';
import { UpdateMessageStatusDto } from './dto/update-message-status.dto';
import { ConnectChannelDto } from './dto/connect-channel.dto';
import { GetMessageContextDto } from './dto/get-message-context.dto';
import { RecordOutboundMessageDto } from './dto/record-outbound-message.dto';
import { ListConversationsDto } from './dto/list-conversations.dto';
import { ListMessagesDto } from './dto/list-messages.dto';
import { MarkConversationReadDto } from './dto/mark-conversation-read.dto';
import { AssignConversationDto } from './dto/assign-conversation.dto';
import { UpdateConversationStatusDto } from './dto/update-conversation-status.dto';
import { CreateChannelOnboardingDto } from './dto/create-channel-onboarding.dto';
import { UpdateChannelOnboardingDto } from './dto/update-channel-onboarding.dto';

@Injectable()
export class WhatsAppService {
    constructor(private readonly prisma: PrismaService) {}

    async updateConversationStatus(dto: UpdateConversationStatusDto) {
        const conversation = await this.prisma.conversation.findFirst({
            where: {
                id: dto.conversationId,
                tenantId: dto.tenantId,
            },
            select: {
                id: true,
            },
        });

        if (!conversation) {
            throw new NotFoundException('Conversation was not found');
        }

        const updated = await this.prisma.conversation.update({
            where: {
                id: conversation.id,
            },
            data: {
                status: dto.status,
            },
            select: {
                id: true,
                tenantId: true,
                status: true,
                assignedUserId: true,
                unreadCount: true,
                updatedAt: true,
            },
        });

        return {
            accepted: true,
            conversationId: updated.id,
            status: updated.status,
            assignedUserId: updated.assignedUserId,
            unreadCount: updated.unreadCount,
            updatedAt: updated.updatedAt,
        };
    }

    async assignConversation(dto: AssignConversationDto) {
        return this.prisma.$transaction(async (tx) => {
            const conversation = await tx.conversation.findFirst({
                where: {
                    id: dto.conversationId,
                    tenantId: dto.tenantId,
                },
                select: {
                    id: true,
                },
            });

            if (!conversation) {
                throw new NotFoundException('Conversation was not found');
            }

            let assignedUser = null;

            if (dto.assignedUserId) {
                const membership = await tx.userTenant.findUnique({
                    where: {
                        userId_tenantId: {
                            userId: dto.assignedUserId,
                            tenantId: dto.tenantId,
                        },
                    },
                    select: {
                        status: true,
                        user: {
                            select: {
                                id: true,
                                displayName: true,
                                email: true,
                            },
                        },
                    },
                });

                if (!membership || membership.status !== 'ACTIVE') {
                    throw new ConflictException(
                        'The selected user is not an active member of this workspace',
                    );
                }

                assignedUser = membership.user;
            }

            await tx.conversation.update({
                where: {
                    id: conversation.id,
                },
                data: {
                    assignedUserId: dto.assignedUserId ?? null,
                },
            });

            return {
                accepted: true,
                conversationId: conversation.id,
                assignedUserId: dto.assignedUserId ?? null,
                assignedUser,
            };
        });
    }

    async createChannelOnboarding(dto: CreateChannelOnboardingDto) {
        const tenant = await this.prisma.tenant.findUnique({
            where: { id: dto.tenantId },
            select: { id: true },
        });

        if (!tenant) {
            throw new NotFoundException('Tenant was not found');
        }

        const existing = await this.prisma.whatsAppChannel.findUnique({
            where: { onboardingSessionId: dto.onboardingSessionId },
            select: { id: true, tenantId: true },
        });

        if (existing) {
            if (existing.tenantId !== dto.tenantId) {
                throw new ConflictException('This onboarding session belongs to another workspace');
            }

            return this.getChannelOnboarding(dto.onboardingSessionId);
        }

        return this.prisma.whatsAppChannel.create({
            data: {
                tenantId: dto.tenantId,
                onboardingSessionId: dto.onboardingSessionId,
                onboardingMode: dto.onboardingMode,
                status: 'PENDING_AUTHORIZATION',
                metaPaymentStatus: 'PENDING_CUSTOMER_ACTION',
            },
            select: {
                id: true,
                onboardingSessionId: true,
                onboardingMode: true,
                status: true,
                metaPaymentStatus: true,
                createdAt: true,
                updatedAt: true,
            },
        });
    }

    async updateChannelOnboarding(dto: UpdateChannelOnboardingDto) {
        const existing = await this.prisma.whatsAppChannel.findUnique({
            where: { onboardingSessionId: dto.onboardingSessionId },
            select: {
                id: true,
                wabaId: true,
                phoneNumberId: true,
                accessTokenEncrypted: true,
                status: true,
                metaPaymentStatus: true,
            },
        });

        if (!existing) {
            throw new NotFoundException('WhatsApp onboarding session was not found');
        }

        const nextStatus = dto.status ?? existing.status;
        const nextPaymentStatus = dto.metaPaymentStatus ?? existing.metaPaymentStatus;
        const nextWabaId = dto.wabaId ?? existing.wabaId;
        const nextPhoneNumberId = dto.phoneNumberId ?? existing.phoneNumberId;
        const nextEncryptedToken = dto.accessTokenEncrypted ?? existing.accessTokenEncrypted;

        if (nextStatus === 'CONNECTED') {
            if (!nextWabaId || !nextPhoneNumberId || !nextEncryptedToken) {
                throw new BadRequestException('A channel cannot connect before its Meta account, phone number and access token are provisioned');
            }

            if (!['CUSTOMER_CONFIRMED', 'VERIFIED'].includes(nextPaymentStatus)) {
                throw new ConflictException('The customer must complete Meta payment setup before the channel can connect');
            }
        }

        const now = new Date();
        return this.prisma.whatsAppChannel.update({
            where: { id: existing.id },
            data: {
                ...(dto.wabaId !== undefined ? { wabaId: dto.wabaId } : {}),
                ...(dto.phoneNumberId !== undefined ? { phoneNumberId: dto.phoneNumberId } : {}),
                ...(dto.displayPhoneNumber !== undefined ? { displayPhoneNumber: dto.displayPhoneNumber } : {}),
                ...(dto.verifiedName !== undefined ? { verifiedName: dto.verifiedName } : {}),
                ...(dto.accessTokenEncrypted !== undefined ? { accessTokenEncrypted: dto.accessTokenEncrypted } : {}),
                ...(dto.metaPaymentStatus !== undefined ? { metaPaymentStatus: dto.metaPaymentStatus } : {}),
                ...(dto.status !== undefined ? { status: dto.status } : {}),
                ...(dto.lastError !== undefined ? { lastError: dto.lastError } : {}),
                ...(dto.status === 'AUTHENTICATED' ? { authorizedAt: now } : {}),
                ...(dto.status === 'CONNECTED' ? { provisionedAt: now, connectedAt: now, lastError: null } : {}),
                ...(dto.status === 'DISCONNECTED' ? { connectedAt: null } : {}),
            },
            select: {
                id: true,
                onboardingMode: true,
                wabaId: true,
                phoneNumberId: true,
                displayPhoneNumber: true,
                verifiedName: true,
                status: true,
                metaPaymentStatus: true,
                authorizedAt: true,
                provisionedAt: true,
                connectedAt: true,
                lastError: true,
                updatedAt: true,
            },
        });
    }

    async getChannelOnboarding(onboardingSessionId: string) {
        const channel = await this.prisma.whatsAppChannel.findUnique({
            where: { onboardingSessionId },
            select: {
                id: true,
                onboardingSessionId: true,
                onboardingMode: true,
                status: true,
                metaPaymentStatus: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        if (!channel) {
            throw new NotFoundException('WhatsApp onboarding session was not found');
        }

        return channel;
    }

    async connectChannel(dto: ConnectChannelDto) {
        const tenant = await this.prisma.tenant.findUnique({
            where: { id: dto.tenantId },
            select: { id: true },
        });
        if (!tenant) throw new NotFoundException('Tenant was not found');

        const existingChannel = await this.prisma.whatsAppChannel.findUnique({
            where: { phoneNumberId: dto.phoneNumberId },
            select: { tenantId: true },
        });
        if (existingChannel && existingChannel.tenantId !== dto.tenantId) {
            throw new ConflictException('This WhatsApp phone number is already connected to another workspace');
        }

        const channel = await this.prisma.whatsAppChannel.upsert({
            where: { phoneNumberId: dto.phoneNumberId },
            create: {
                tenantId: dto.tenantId,
                wabaId: dto.wabaId,
                phoneNumberId: dto.phoneNumberId,
                accessTokenEncrypted: dto.accessTokenEncrypted,
                displayPhoneNumber: dto.displayPhoneNumber,
                verifiedName: dto.verifiedName,
                onboardingMode: 'CLOUD_API',
                status: 'CONNECTED',
                authorizedAt: new Date(),
                provisionedAt: new Date(),
                connectedAt: new Date(),
                metaPaymentStatus: 'PENDING_CUSTOMER_ACTION',
            },
            update: {
                tenantId: dto.tenantId,
                wabaId: dto.wabaId,
                accessTokenEncrypted: dto.accessTokenEncrypted,
                displayPhoneNumber: dto.displayPhoneNumber,
                verifiedName: dto.verifiedName,
                onboardingMode: 'CLOUD_API',
                status: 'CONNECTED',
                authorizedAt: new Date(),
                provisionedAt: new Date(),
                connectedAt: new Date(),
                lastError: null,
            },
            select: { id: true, tenantId: true, wabaId: true, phoneNumberId: true, displayPhoneNumber: true, verifiedName: true, status: true, connectedAt: true },
        });
        return channel;
    }

    async listChannels(tenantId: string) {
        return this.prisma.whatsAppChannel.findMany({
            where: { tenantId },
            orderBy: { connectedAt: 'desc' },
            select: {
                id: true,
                onboardingMode: true,
                wabaId: true,
                phoneNumberId: true,
                displayPhoneNumber: true,
                verifiedName: true,
                status: true,
                metaPaymentStatus: true,
                authorizedAt: true,
                provisionedAt: true,
                connectedAt: true,
                lastError: true,
            },
        });
    }

    async getChannel(phoneNumberId: string) {
        const channel = await this.prisma.whatsAppChannel.findUnique({
            where: { phoneNumberId },
            select: {
                id: true, tenantId: true, wabaId: true, phoneNumberId: true,
                displayPhoneNumber: true, verifiedName: true, status: true,
            },
        });

        if (!channel || channel.status !== 'CONNECTED') {
            throw new NotFoundException('Connected WhatsApp channel was not found');
        }

        return channel;
    }

    async listConversations(dto: ListConversationsDto) {
        const limit = dto.limit ?? 20;
        const search = dto.search?.trim();

        const conversations = await this.prisma.conversation.findMany({
            where: {
                tenantId: dto.tenantId,
                ...(search
                    ? {
                        OR: [
                            {
                                customer: {
                                    name: {
                                        contains: search,
                                        mode: 'insensitive',
                                    },
                                },
                            },
                            {
                                customer: {
                                    phone: {
                                        contains: search,
                                    },
                                },
                            },
                            {
                                lastMessagePreview: {
                                    contains: search,
                                    mode: 'insensitive',
                                },
                            },
                        ],
                    }
                    : {}),
            },
            take: limit + 1,
            ...(dto.cursor
                ? {
                    cursor: { id: dto.cursor },
                    skip: 1,
                }
                : {}),
            orderBy: [
                { lastMessageAt: 'desc' },
                { id: 'desc' },
            ],
            select: {
                id: true,
                status: true,
                assignedUserId: true,
                lastMessageAt: true,
                lastMessagePreview: true,
                unreadCount: true,
                createdAt: true,
                updatedAt: true,
                customer: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                    },
                },
                channel: {
                    select: {
                        id: true,
                        displayPhoneNumber: true,
                        verifiedName: true,
                        status: true,
                    },
                },
                _count: {
                    select: {
                        messages: true,
                    },
                },
            },
        });

        const hasMore = conversations.length > limit;
        const items = conversations.slice(0, limit);

        return {
            items,
            nextCursor: hasMore ? items[items.length - 1].id : null,
            hasMore,
        };
    }

    async listMessages(dto: ListMessagesDto) {
        const limit = dto.limit ?? 50;

        const conversation = await this.prisma.conversation.findFirst({
            where: {
                id: dto.conversationId,
                tenantId: dto.tenantId,
            },
            select: { id: true },
        });

        if (!conversation) {
            throw new NotFoundException('Conversation was not found');
        }

        if (dto.cursor) {
            const cursorMessage = await this.prisma.message.findFirst({
                where: {
                    id: dto.cursor,
                    conversationId: conversation.id,
                },
                select: { id: true },
            });

            if (!cursorMessage) {
                throw new BadRequestException('Invalid message cursor');
            }
        }

        const records = await this.prisma.message.findMany({
            where: {
                conversationId: conversation.id,
            },
            take: limit + 1,
            ...(dto.cursor
                ? {
                    cursor: { id: dto.cursor },
                    skip: 1,
                }
                : {}),
            orderBy: [
                { createdAt: 'desc' },
                { id: 'desc' },
            ],
            select: {
                id: true,
                providerMessageId: true,
                direction: true,
                messageType: true,
                text: true,
                mediaId: true,
                mediaMimeType: true,
                status: true,
                sentAt: true,
                deliveredAt: true,
                readAt: true,
                failedAt: true,
                errorCode: true,
                createdAt: true,
            },
        });

        const hasMore = records.length > limit;
        const page = records.slice(0, limit);
        const nextCursor = hasMore
            ? page[page.length - 1].id
            : null;

        return {
            items: page.reverse(),
            nextCursor,
            hasMore,
        };
    }

    async markConversationRead(dto: MarkConversationReadDto) {
        const result = await this.prisma.conversation.updateMany({
            where: {
                id: dto.conversationId,
                tenantId: dto.tenantId,
            },
            data: {
                unreadCount: 0,
            },
        });

        if (result.count === 0) {
            throw new NotFoundException('Conversation was not found');
        }

        return {
            accepted: true,
            conversationId: dto.conversationId,
            unreadCount: 0,
        };
    }

    async getMessageContext(dto: GetMessageContextDto) {
        const conversation = await this.prisma.conversation.findFirst({
            where: {
                id: dto.conversationId,
                tenantId: dto.tenantId,
            },
            select: {
                id: true,
                customer: {
                    select: {
                        phone: true,
                    },
                },
                channel: {
                    select: {
                        phoneNumberId: true,
                        accessTokenEncrypted: true,
                        status: true,
                    },
                },
            },
        });

        if (conversation === null) {
            throw new NotFoundException('Conversation was not found');
        }

        const customerPhone = conversation.customer.phone;

        if (customerPhone === null || !customerPhone.trim()) {
            throw new ConflictException(
                'The customer does not have a valid WhatsApp number',
            );
        }

        if (conversation.channel.status !== 'CONNECTED') {
            throw new ConflictException('The WhatsApp channel is not connected');
        }

        return {
            conversationId: conversation.id,
            recipient: customerPhone.replace(/[^\d]/g, ''),
            phoneNumberId: conversation.channel.phoneNumberId,
            accessTokenEncrypted: conversation.channel.accessTokenEncrypted,
        };
    }

    async recordOutboundMessage(dto: RecordOutboundMessageDto) {
        const conversation = await this.prisma.conversation.findFirst({
            where: {
                id: dto.conversationId,
                tenantId: dto.tenantId,
            },
            select: { id: true },
        });

        if (!conversation) {
            throw new NotFoundException('Conversation was not found');
        }

        const now = new Date();

        const message = await this.prisma.$transaction(async (tx) => {
            const created = await tx.message.create({
                data: {
                    conversationId: conversation.id,
                    providerMessageId: dto.providerMessageId,
                    direction: 'OUTBOUND',
                    messageType: 'TEXT',
                    text: dto.text,
                    status: dto.status,
                    sentAt: dto.status === 'SENT' ? now : null,
                    failedAt: dto.status === 'FAILED' ? now : null,
                    errorCode: dto.errorCode,
                    rawPayload: dto.rawPayload as any,
                },
                select: {
                    id: true,
                    conversationId: true,
                    providerMessageId: true,
                    direction: true,
                    messageType: true,
                    text: true,
                    status: true,
                    sentAt: true,
                    failedAt: true,
                    errorCode: true,
                    createdAt: true,
                },
            });

            await tx.conversation.update({
                where: { id: conversation.id },
                data: {
                    lastMessageAt: now,
                    lastMessagePreview: dto.text,
                    status: 'OPEN',
                },
            });

            return created;
        });

        return { accepted: true, message };
    }

    async updateMessageStatus(dto: UpdateMessageStatusDto) {
        const status = dto.status.toUpperCase();
        const statusMap: Record<string, string> = {
            SENT: 'SENT',
            DELIVERED: 'DELIVERED',
            READ: 'READ',
            FAILED: 'FAILED',
        };
        const normalizedStatus = statusMap[status];
        if (!normalizedStatus) {
            return { accepted: false, ignored: true };
        }

        const message = await this.prisma.message.findUnique({
            where: { providerMessageId: dto.providerMessageId },
            select: { id: true },
        });
        if (!message) return { accepted: true, ignored: true };

        const timestamp = dto.timestamp ? new Date(Number(dto.timestamp) * 1000) : new Date();
        const occurredAt = Number.isNaN(timestamp.getTime()) ? new Date() : timestamp;
        const update: Record<string, unknown> = { status: normalizedStatus };
        if (normalizedStatus === 'SENT') update.sentAt = occurredAt;
        if (normalizedStatus === 'DELIVERED') update.deliveredAt = occurredAt;
        if (normalizedStatus === 'READ') update.readAt = occurredAt;
        if (normalizedStatus === 'FAILED') {
            update.failedAt = occurredAt;
            update.errorCode = dto.errorCode;
        }

        await this.prisma.message.update({
            where: { id: message.id },
            data: update as any,
        });
        return { accepted: true, updated: true };
    }

    async recordInboundMessage(dto: RecordInboundMessageDto) {
        const existing = await this.prisma.message.findUnique({
            where: { providerMessageId: dto.providerMessageId },
            select: { id: true, conversationId: true },
        });

        if (existing) {
            return { accepted: true, duplicate: true, ...existing };
        }

        const channel = await this.prisma.whatsAppChannel.findUnique({
            where: { phoneNumberId: dto.phoneNumberId },
            select: { id: true, tenantId: true, status: true },
        });

        if (!channel || channel.status !== 'CONNECTED') {
            throw new NotFoundException('Connected WhatsApp channel was not found');
        }

        const phone = dto.from.replace(/[^\d+]/g, '');
        const messageDate = new Date(Number(dto.timestamp) * 1000);
        const occurredAt = Number.isNaN(messageDate.getTime()) ? new Date() : messageDate;

        let result: { conversationId: string; messageId: string };
        try {
            result = await this.prisma.$transaction(async (tx) => {
            let customer = await tx.customer.findFirst({
                where: { tenantId: channel.tenantId, phone },
                select: { id: true },
            });

            if (!customer) {
                customer = await tx.customer.create({
                    data: { tenantId: channel.tenantId, phone, name: phone },
                    select: { id: true },
                });
            }

            const conversation = await tx.conversation.upsert({
                where: {
                    tenantId_channelId_customerId: {
                        tenantId: channel.tenantId,
                        channelId: channel.id,
                        customerId: customer.id,
                    },
                },
                create: {
                    tenantId: channel.tenantId,
                    channelId: channel.id,
                    customerId: customer.id,
                    lastMessageAt: occurredAt,
                    lastMessagePreview: dto.text ?? `[${dto.messageType}]`,
                    unreadCount: 1,
                },
                update: {
                    status: 'OPEN',
                    lastMessageAt: occurredAt,
                    lastMessagePreview: dto.text ?? `[${dto.messageType}]`,
                    unreadCount: { increment: 1 },
                },
                select: { id: true },
            });

            const message = await tx.message.create({
                data: {
                    conversationId: conversation.id,
                    providerMessageId: dto.providerMessageId,
                    direction: 'INBOUND',
                    messageType: dto.messageType.toUpperCase(),
                    text: dto.text,
                    mediaId: dto.mediaId,
                    mediaMimeType: dto.mediaMimeType,
                    status: 'RECEIVED',
                    sentAt: occurredAt,
                    rawPayload: dto.rawPayload as any,
                },
                select: { id: true },
            });

                return { conversationId: conversation.id, messageId: message.id };
            });
        } catch (error) {
            if ((error as { code?: string })?.code !== 'P2002') throw error;
            const duplicate = await this.prisma.message.findUnique({
                where: { providerMessageId: dto.providerMessageId },
                select: { id: true, conversationId: true },
            });
            if (!duplicate) throw error;
            return { accepted: true, duplicate: true, messageId: duplicate.id, conversationId: duplicate.conversationId };
        }

        return { accepted: true, duplicate: false, ...result };
    }
}
