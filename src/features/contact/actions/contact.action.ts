"use server";
import { sendMessage } from "../services/contact.service";
import type { ContactState } from "../types/contact.types";
import { readMessage } from "../utils/contact.utils";
/** Public by design. Input is validated in the service before it is forwarded. */
export async function submitContact(
  _previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  return sendMessage(readMessage(form));
}
