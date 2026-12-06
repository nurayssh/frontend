"use client";

import InvitationView from "./InvitationView";
import { useInvitation } from "./shared";

// Предпросмотр из формы /create
export default function PreviewPage() {
  return <InvitationView data={useInvitation()} rsvpHref="/invitation/botanical/rsvp" />;
}
