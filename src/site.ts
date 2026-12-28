interface Contact {
  /** The words on the button, such as "Message us on WhatsApp". */
  label: string;
  /** For example https://wa.me/256..., mailto:... or the address of a form. */
  href: string;
}

export const appUrl = 'https://trycoredi.michaelmukiibi.tech';

/** TODO before launch: where business enquiries go. While this is null, the page shows a marked gap. */
export const businessContact = null as Contact | null;
