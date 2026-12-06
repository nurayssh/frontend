"use server";

import { randomBytes } from "node:crypto";
import { db } from "@/lib/db";

// Эти функции можно вызвать напрямую, поэтому всё проверяем на сервере.
const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function createInvitation(input: {
  design: string;
  bride: string;
  groom: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  message: string;
}): Promise<{ ok: true; slug: string; token: string } | { ok: false; error: string }> {
  const bride = clean(input.bride, 60);
  const groom = clean(input.groom, 60);
  const venue = clean(input.venue, 120);
  const date = clean(input.date, 10);
  const time = clean(input.time, 5);

  if (!bride || !groom || !venue || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) {
    return { ok: false, error: "Заполните имена, дату, время и место." };
  }

  try {
    const { data, error } = await db()
      .from("invitations")
      .insert({
        slug: randomBytes(6).toString("hex"),
        design: clean(input.design, 30) || "botanica",
        bride,
        groom,
        event_date: date,
        event_time: time,
        venue,
        address: clean(input.address, 200),
        message: clean(input.message, 1000),
      })
      .select("slug, owner_token")
      .single();
    if (error) throw new Error(error.message);
    return { ok: true, slug: data.slug, token: data.owner_token };
  } catch (error) {
    console.error("createInvitation:", error);
    return { ok: false, error: "Не получилось сохранить. Подробности в терминале." };
  }
}

export async function submitRsvp(
  slug: string,
  input: { id?: string; name: string; attending: boolean; guests: number; note: string }
): Promise<{ ok: true; id: string } | { ok: false }> {
  const name = clean(input.name, 100);
  const attending = input.attending === true;
  const guests = attending ? input.guests : 0;
  if (!name || !Number.isInteger(guests) || guests < (attending ? 1 : 0) || guests > 4) {
    return { ok: false };
  }

  try {
    const client = db();
    const { data: invitation } = await client
      .from("invitations")
      .select("id")
      .eq("slug", clean(slug, 40))
      .maybeSingle();
    if (!invitation) return { ok: false };

    const row = { invitation_id: invitation.id, name, attending, guests, note: clean(input.note, 500) };
    // «Изменить ответ» обновляет ту же запись, а не создаёт вторую.
    const query = input.id
      ? client.from("rsvps").update(row).eq("id", input.id).eq("invitation_id", invitation.id)
      : client.from("rsvps").insert(row);
    const { data, error } = await query.select("id").single();
    if (error) throw new Error(error.message);
    return { ok: true, id: data.id };
  } catch (error) {
    console.error("submitRsvp:", error);
    return { ok: false };
  }
}
