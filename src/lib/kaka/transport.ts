// How Kakaji's replies leave the server. The mock transport records
// them and sends nothing; the live one uses the same official Cloud API
// senders as Flows (they also save each message to the inbox as a bot
// message).

import {
  engineSendInteractiveButtons,
  engineSendInteractiveList,
  engineSendText,
} from '@/lib/flows/meta-send'
import type { OutMessage } from './journey'

export interface KakaTransport {
  send(message: OutMessage): Promise<void>
}

/** Records every message in `sink` and sends nothing. */
export function mockTransport(sink: OutMessage[]): KakaTransport {
  return {
    async send(message) {
      sink.push(message)
    },
  }
}

export function liveTransport(args: {
  accountId: string
  userId: string
  conversationId: string
  contactId: string
}): KakaTransport {
  const base = {
    accountId: args.accountId,
    userId: args.userId,
    conversationId: args.conversationId,
    contactId: args.contactId,
  }
  return {
    async send(message) {
      switch (message.kind) {
        case 'text':
          await engineSendText({ ...base, text: message.body, aiGenerated: true })
          return
        case 'buttons':
          await engineSendInteractiveButtons({
            ...base,
            bodyText: message.body,
            buttons: message.buttons,
            footerText: message.footer,
          })
          return
        case 'list':
          await engineSendInteractiveList({
            ...base,
            bodyText: message.body,
            buttonLabel: message.buttonLabel,
            sections: [{ rows: message.rows }],
            footerText: message.footer,
          })
          return
      }
    },
  }
}
