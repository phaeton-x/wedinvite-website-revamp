---
title: "Free Wedding RSVP Tracker Template (Per Function)"
meta_description: "Free wedding RSVP tracker template with a reply and a headcount for each function. Download as CSV for Excel or Google Sheets."
slug: rsvp-tracker-template
url: /tools/rsvp-tracker-template
canonical: https://www.wedinvite.com/tools/rsvp-tracker-template
lang: en-IN
primary_keyword: "rsvp tracker template wedding"
secondary_keywords: ["wedding rsvp tracker", "rsvp tracker excel", "wedding rsvp spreadsheet"]
page_type: Template download (type H)
og_title: "Free Wedding RSVP Tracker Template (Per Function)"
og_description: "Free wedding RSVP tracker template with a reply and a headcount for each function. Download as CSV for Excel or Google Sheets."
og_image: /assets/images/og/rsvp-tracker-template.jpg
hreflang: "en-IN"
internal_links: ["wedding-guest-list-template", "wedding-rsvp-messages", "how-to-manage-wedding-guest-list", "whatsapp-wedding-invitation", "invite-some-guests-to-some-functions"]
author: WedInvite team
last_updated: 2026-12-02
status: draft
priority: 17
---

# Free Wedding RSVP Tracker Template (Reply and Count for Each Function)

This free RSVP tracker is built for weddings with several functions. For each household it records a reply (Attending, Not attending or Pending) and a headcount for each function, so you can see who is coming to what.

**[Download the RSVP tracker (CSV, opens in Excel and Google Sheets)](/downloads/rsvp-tracker-template.csv)**

## What is in the template

| Column | What to put there |
|---|---|
| Household, Contact person, Phone | Who the invitation went to |
| Mehendi reply / count | Attending, Not attending or Pending, and how many people |
| Haldi reply / count | Same |
| Sangeet reply / count | Same |
| Wedding reply / count | Same |
| Reception reply / count | Same |
| Last reminder sent | The date of your last reminder |
| Notes | For example "Call if no reply" |

## How to use it

1. Copy your households from your [guest list](/tools/wedding-guest-list-template).
2. As replies come in, enter Attending, Not attending or Pending for each function, and the number of people.
3. Add totals at the bottom of each count column.
4. Filter for "Pending" to see who needs a reminder.

## Useful formulas

To count households attending the wedding (reply in column J):

`=COUNTIF(J2:J200,"Attending")`

To add up the people attending the wedding (counts in column K):

`=SUMIF(J2:J200,"Attending",K2:K200)`

To count households still pending for the reception (reply in column L):

`=COUNTIF(L2:L200,"Pending")`

Change the column letters to match your sheet.

## Tips

- Use the same three words every time (Attending, Not attending, Pending) so formulas work.
- Record a count even for "Not attending" as 0, so you know it was a deliberate reply.
- Send a reminder to those who are pending. See [wedding RSVP messages](/blog/wedding-rsvp-messages).
- Review totals weekly as the date approaches, and share them with your caterer.

## Limits of a sheet

A sheet depends on you entering every reply by hand. If you are collecting replies from many people across several functions, an app that captures replies per function can save time. WedInvite by Matrimony.com lets guests choose Attending or Not attending for each event and tell you how many are coming. See [WhatsApp wedding invitation](/whatsapp-wedding-invitation).

## Frequently asked questions

### Is this RSVP tracker free?

Yes. You can download it and use it in Excel or Google Sheets.

### Can I track RSVPs for each function separately?

Yes. The template has a reply and a headcount for each function.

### How do I count who is attending?

Use COUNTIF to count households with a reply of Attending, and SUMIF to add up the people. Examples are on this page.

### What if a guest changes their reply?

Overwrite the reply and the count, and note the date in the Notes column.

### How often should I update the tracker?

Update it whenever a reply comes in, and review totals weekly as the date approaches.

## Send each household its own invitation

> Inviting many households to several events? **WedInvite by Matrimony.com** sends one personal WhatsApp invitation to each household, listing only the events that household is invited to, and shows you who has replied for each event. Guests open their invitation with one tap, with no app to install and no account to create.
>
> [Get WedInvite by Matrimony.com on Google Play](https://play.google.com/store/apps/details?id=com.matrimony.wedinvite&referrer=utm_source%3Dwedinvite_web%26utm_medium%3Dseo%26utm_campaign%3Drsvp-tracker-template)  
> [Get WedInvite by Matrimony.com on the App Store]({{APP_STORE_URL}})

## Related reading

- [Wedding guest list template](/tools/wedding-guest-list-template)
- [Wedding RSVP messages](/blog/wedding-rsvp-messages)
- [How to manage a wedding guest list](/blog/how-to-manage-wedding-guest-list)
- [WhatsApp wedding invitation](/whatsapp-wedding-invitation)
- [Invite only some guests to some functions](/blog/invite-some-guests-to-some-functions)

## Image suggestions

- `rsvp-tracker-preview.jpg`: alt="Preview of the RSVP tracker with a reply and count for each function"
- `rsvp-tracker-formulas.jpg`: alt="COUNTIF and SUMIF formulas for counting RSVPs"

## FAQPage schema (render from the FAQ above; must match visible text)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is this RSVP tracker free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can download it and use it in Excel or Google Sheets."
      }
    },
    {
      "@type": "Question",
      "name": "Can I track RSVPs for each function separately?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The template has a reply and a headcount for each function."
      }
    },
    {
      "@type": "Question",
      "name": "How do I count who is attending?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Use COUNTIF to count households with a reply of Attending, and SUMIF to add up the people. Examples are on this page."
      }
    },
    {
      "@type": "Question",
      "name": "What if a guest changes their reply?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Overwrite the reply and the count, and note the date in the Notes column."
      }
    },
    {
      "@type": "Question",
      "name": "How often should I update the tracker?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Update it whenever a reply comes in, and review totals weekly as the date approaches."
      }
    }
  ]
}
```
