"use client";

import RsvpView from "../RsvpView";
import { useInvitation } from "../shared";

export default function PreviewRsvpPage() {
  return <RsvpView data={useInvitation()} backHref="/invitation/botanical" />;
}
