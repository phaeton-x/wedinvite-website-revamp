---
title: "Free Wedding Guest List Template (Excel, Google Sheets)"
meta_description: "Free wedding guest list template for Indian weddings: households, sides, functions and headcount. Download as CSV for Excel or Google Sheets."
slug: wedding-guest-list-template
url: /tools/wedding-guest-list-template
canonical: https://www.wedinvite.com/tools/wedding-guest-list-template
lang: en-IN
primary_keyword: "wedding guest list excel"
secondary_keywords: ["wedding guest list template", "wedding guest list excel template", "indian wedding guest list format"]
page_type: Template download (type H)
og_title: "Free Wedding Guest List Template (Excel, Google Sheets)"
og_description: "Free wedding guest list template for Indian weddings: households, sides, functions and headcount. Download as CSV for Excel or Google Sheets."
og_image: /assets/images/og/wedding-guest-list-template.jpg
hreflang: "en-IN"
internal_links: ["how-to-manage-wedding-guest-list", "rsvp-tracker-template", "how-to-invite-guests-to-wedding", "whatsapp-wedding-invitation", "family-help-wedding-guest-list"]
author: WedInvite team
last_updated: 2026-12-02
status: draft
priority: 16
---

# Free Wedding Guest List Template (Excel and Google Sheets)

This free wedding guest list template is built for Indian weddings with many functions. It has one row for each household, a column for each function, and room for the side, relationship, city, headcount and notes.

**[Download the template (CSV, opens in Excel and Google Sheets)](/downloads/wedding-guest-list-template.csv)**

## What is in the template

| Column | What to put there |
|---|---|
| Household | Family or household name |
| Contact person | The person you will call or message |
| Phone | Their mobile number |
| Side | Bride, Groom or Both |
| Relationship | Family, Friend, Colleague, Neighbour |
| City | Useful for travel and stay |
| Expected headcount | How many people you expect from this household |
| Mehendi, Haldi, Sangeet, Wedding, Reception | Y if the household is invited to that function |
| Invitation sent (date) | When you sent it |
| Notes | For example "Call first (elder)" or "Reception only" |

## How to use it

1. **Open the file** in Excel or upload it to Google Sheets.
2. **Delete the example rows** and add your households.
3. **Mark Y** in each function column that household is invited to.
4. **Total each function column** to see how many households are invited, and add headcounts to see how many people.
5. **Share one copy** with the people helping, and ask them not to make their own copies.

## Useful formulas

To count households invited to the wedding (column K, rows 2 to 200):

`=COUNTIF(K2:K200,"Y")`

To count the expected people invited to the wedding, where headcount is in column G:

`=SUMIF(K2:K200,"Y",G2:G200)`

Change the column letters to match your sheet.

## Tips

- Add or rename function columns to match your wedding.
- Use filters to see who is invited to a particular function.
- Keep phone numbers in a consistent format.
- Do not share the sheet publicly: it contains your guests' phone numbers.
- In the WedInvite app you can add guest tags from the existing list or create new ones.

## Next steps

Once your list is ready, you need to invite guests and track replies. See [how to manage a wedding guest list](/blog/how-to-manage-wedding-guest-list), [how to invite guests to a wedding](/blog/how-to-invite-guests-to-wedding) and the [RSVP tracker template](/tools/rsvp-tracker-template).

## Frequently asked questions

### Is this wedding guest list template free?

Yes. You can download it and use it in Excel or Google Sheets.

### Does the template work for weddings with many functions?

Yes. It has a column for each function, which you can rename or extend.

### Can I use this template in Google Sheets?

Yes. Upload the CSV file to Google Drive and open it with Google Sheets.

### How do I count guests for each function?

Mark Y for each function a household is invited to, then use COUNTIF to count households and SUMIF to add the expected number of people.

### Should I put guests' phone numbers in a shared sheet?

Only share the sheet with people who are helping you, and avoid public links, since it contains personal phone numbers.

## Send each household its own invitation

> Inviting many households to several events? **WedInvite by Matrimony.com** sends one personal WhatsApp invitation to each household, listing only the events that household is invited to, and shows you who has replied for each event. Guests open their invitation with one tap, with no app to install and no account to create.
>
> [Get WedInvite by Matrimony.com on Google Play](https://play.google.com/store/apps/details?id=com.matrimony.wedinvite&referrer=utm_source%3Dwedinvite_web%26utm_medium%3Dseo%26utm_campaign%3Dwedding-guest-list-template)  
> [Get WedInvite by Matrimony.com on the App Store]({{APP_STORE_URL}})

## Related reading

- [How to manage a wedding guest list](/blog/how-to-manage-wedding-guest-list)
- [RSVP tracker template](/tools/rsvp-tracker-template)
- [How to invite guests to a wedding](/blog/how-to-invite-guests-to-wedding)
- [WhatsApp wedding invitation](/whatsapp-wedding-invitation)
- [Family help with the guest list](/blog/family-help-wedding-guest-list)

## Image suggestions

- `guest-list-template-preview.jpg`: alt="Preview of the wedding guest list template with example rows"
- `guest-list-formulas.jpg`: alt="COUNTIF and SUMIF formulas for counting guests by function"

## FAQPage schema (render from the FAQ above; must match visible text)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is this wedding guest list template free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. You can download it and use it in Excel or Google Sheets."
      }
    },
    {
      "@type": "Question",
      "name": "Does the template work for weddings with many functions?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. It has a column for each function, which you can rename or extend."
      }
    },
    {
      "@type": "Question",
      "name": "Can I use this template in Google Sheets?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Upload the CSV file to Google Drive and open it with Google Sheets."
      }
    },
    {
      "@type": "Question",
      "name": "How do I count guests for each function?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Mark Y for each function a household is invited to, then use COUNTIF to count households and SUMIF to add the expected number of people."
      }
    },
    {
      "@type": "Question",
      "name": "Should I put guests' phone numbers in a shared sheet?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Only share the sheet with people who are helping you, and avoid public links, since it contains personal phone numbers."
      }
    }
  ]
}
```
