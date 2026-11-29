# Set Up Google Business Profile for Nulo Cake

Prepared: 2026-12-05.

This is an owner-operated guide for the cake business behind
`https://nulocake.pl/`, not confirmation that a Google Business Profile (GBP)
exists, is eligible, or has been verified. It is based on repository content.
Google Maps, the owner's Google account, and live Google policy pages were not
checked while writing it. Confirm current requirements in the official
references before publishing; menus and features vary by country and category.

## 1. Gather and Confirm the Business Details

Use the following as a preparation sheet, not proof of real-world details:

| Field | Repository value / action |
| --- | --- |
| Business name | `Nulo Cake`; owner must confirm the real-world brand spelling, including whether `nulo.cake` is used instead |
| Business activity | Artisanal, custom-made celebration cakes; confirm current wedding and other occasion offerings |
| Person introduced on the site | Magda; do not add her name to the listing unless it is part of the established business name |
| Website | `https://nulocake.pl/` |
| Offer / gallery / contact | `/oferta/`, `/galeria/`, `/kontakt/` on the production domain |
| Main phone | `+48 500 268 600` |
| Main contact email | `kontakt@nulocake.pl` |
| Published address | Krzyszkowice 756, 32-445 Krzyszkowice, Poland |
| Customer pickup | The contact page says pickup time is agreed when reserving a cake |
| Instagram | `https://www.instagram.com/nulo.cake/` |
| Facebook | `https://www.facebook.com/profile.php?id=61583364552840` |
| Premises | Home-based cake workshop, confirmed by the owner; do not present it as a walk-in shop |
| Customer catchment | Owner welcomes customers from Krzyszkowice, Myślenice, Kraków and nearby places in Małopolska; this is not confirmation of delivery or GBP service-area eligibility |
| Hours / delivery | Not established; ask the owner, do not invent |
| Existing Maps listing / Place ID | Not established; search before creating anything |

Sources: `src/config/contact.ts`, `src/pages/kontakt.astro`,
`src/pages/oferta.astro`, `src/pages/o-mnie.astro`, and
`src/components/Navigation.astro`.

The website's contact JSON-LD uses the Schema.org type `Bakery`. This is not a
verified Google category, proof of GBP eligibility, or evidence of an existing
Maps listing. Its map currently searches the address rather than using a
confirmed business Place ID.

Prepare an owner-controlled Google account with two-step verification and
recovery options. Have access to the business phone, email, premises, and
legitimate evidence of the business and authority to manage it.

GBP is free. Google Ads, a paid agency, a WordPress plugin, DNS changes, a Maps
API key, and changes to the Astro application are not prerequisites.
[Search Console setup](./setup-gsc.md) is separate: GSC verification does not
guarantee GBP verification, even if Google sometimes recognizes existing signals.

## 2. Decide Eligibility and Address Visibility Before Creating a Profile

The business must meet Google's eligibility rules, including genuine
in-person customer contact. A website or online-only shop alone is not enough.
The site's scheduled pickup statement is useful context, not conclusive proof.
Food-business registration and sanitary compliance remain separate obligations;
Google verification does not certify them.

Ask the owner:

1. Do customers actually come to Krzyszkowice 756 for pickup or consultations?
2. Is the location controlled by the business, with staff available for the
   customer-facing operation and permanent, fixed business-name signage?
3. Does Nulo Cake itself deliver to customers or provide services at their
   locations? A testimonial saying a cake arrived does not establish this.
4. This is a private home. Should its address be publicly visible on the profile?
5. What hours, appointment rules, and delivery areas are genuinely supported?

Choose the matching model:

| Actual operation | Appropriate approach |
| --- | --- |
| Eligible customer-facing premises with permanent signage, where customers are genuinely received | Location-based profile; show the real address and accurate map pin |
| Business travels/delivers to customers and does not receive them at its base | Service-area business; give Google the real base for verification and hide it publicly |
| Eligible customer-facing premises plus the business travels/delivers to customers | Hybrid profile; show the eligible address and add genuine service areas |
| Online-only operation without eligible in-person contact | Do not create a GBP |
| Appointment-only pickup at a home/workshop, without clear eligibility or signage | Resolve the policy question first; do not assume either a storefront or service-area profile is allowed |

**Specific caution for this site:** delivery is not confirmed. Do not hide a
pickup-only location and claim a service-area business simply for privacy.
Conversely, do not publish a home as a walk-in cake shop or install fictitious
hours. Check Google's current guidance or contact GBP support if the actual
appointment-only operation does not fit the requirements clearly.

For a displayed address, Google expects a real customer-facing location and
permanent business signage. Do not use a PO box, virtual office, borrowed
address, or an unstaffed location to qualify. Add signage only when it genuinely
represents the business, not as a temporary verification prop.

If a service-area profile should hide its address, Google's private verification
address must still be accurate. Hiding it in GBP does **not** remove the address
from this website, its `Bakery` JSON-LD, its map, or other directories. Review
those separately with the owner before promising address privacy.

Record the selected model and supporting facts. If eligibility is unresolved,
stop before creating or publishing a listing; the website can remain online.

## 3. Find and Recover an Existing Listing First

1. Sign in as the business owner and search Google Search and Maps for:
   `Nulo Cake`, `nulo.cake`, the phone number, and the Krzyszkowice address.
   Review plausible name variants and nearby pins.
2. Open any matching listing and compare its business, location, phone,
   photos, and website. Do not assume an address result is a business listing.
3. If the owner's account already manages it, edit that profile.
4. If a real listing is unclaimed, choose **Own this business?**, **Claim this
   business**, or the equivalent and follow the verification flow.
5. If someone else manages it, use Google's **Request access** / ownership
   process. Contact a known former manager if appropriate. Follow the waiting
   period Google shows; do not create a competing listing.
6. If genuine duplicates exist, collect their Maps URLs and use Google's
   duplicate/support process. Do not mark a legitimate operating business as
   permanently closed just to remove a duplicate.
7. Only if there is no existing profile and eligibility is resolved, start
   creation from <https://business.google.com/> or Google's **Add your business**
   flow in Search/Maps.

Replacing WordPress with Astro does not require a new profile, new business
opening date, or loss of existing reviews. Retain the business's identity and
update the website link if needed. One workshop does not justify separate
profiles for wedding cakes, birthday cakes, nearby towns, or Magda personally.

## 4. Create or Complete the Core Profile

Google may request verification before every field below is available.
Prepare the details first, complete the fields offered, verify, then return
for any remaining fields. Do not make unsupported claims just to fill a field.

### Name and categories

- Use the confirmed real-world name, likely `Nulo Cake` or `nulo.cake`.
  Match established branding and signage; the domain is not automatically the
  business name.
- Do not append keywords such as "best wedding cakes Krakow", a phone number,
  service area, promotional slogan, or URL unless legitimately part of the name.
- Search the category picker for the closest available category to **Cake
  shop**. If unsuitable or unavailable, evaluate **Bakery**. **Wedding bakery**
  may be an additional category only if it is available and accurately describes
  a real part of the operation.
- Use the actual localized category options Google offers in Poland; these
  English labels are candidates, not promises of current availability.
  Choose the most specific accurate primary category and few additional ones.
  Do not add restaurant, cafe, catering, or retail categories for exposure alone.

### Location, map pin, and service areas

- For a displayed location, enter country Poland, locality Krzyszkowice,
  postal code `32-445`, and address line `Krzyszkowice 756`, after the owner
  confirms the official address. Do not invent a street name.
- Check the map manually: this must be the correct village and building, with
  the pin at the actual customer entrance, not the postal-code center.
- Answer customer-visits and delivery/service-area questions truthfully using
  section 2. If hiding the address, check the public result after publication.
- Add service areas only for places the business actually travels/delivers to.
  Krzyszkowice is confirmed as the base, not a confirmed delivery zone.
  Nearby towns or Krakow require owner confirmation.
- Do not list a city just because customers from there can collect a cake.
  Service areas do not create branches or guarantee rankings in those places.

### Contact information and links

- Add `+48 500 268 600` only after confirming the number is controlled by the
  business, reaches the business directly, and is monitored. Avoid replacing
  it with an unapproved tracking or lead-generation number.
- Set the website to `https://nulocake.pl/`, never GitHub Pages or `nulo.cake`.
  Confirm the live site works on mobile and has no certificate warning.
- If social-profile fields are offered, add the confirmed Instagram and
  Facebook URLs from section 1. Check ownership and public accessibility first.
- Keep `kontakt@nulocake.pl` as the business contact reference. GBP does not
  necessarily expose a public email field; do not put email/URLs into the name
  or description just to force them onto the profile.
- A WhatsApp or other contact option may be offered for some accounts/regions.
  Enable it only if available and monitored. Do not rely on retired native
  GBP chat/call-history features or a mandatory messaging setup.

### Hours, appointments, and attributes

- Agree real customer-facing hours with the owner. Do not copy kitchen
  production hours, phone availability, or the seasonal pickup date into
  regular opening hours. Never select "Open 24 hours" for convenience.
- The site says pickup is arranged individually. If genuinely appointment-only,
  follow Google's current guidance for businesses that should not show regular
  hours; use the available "no main hours" option where appropriate.
  Do not invent weekly walk-in hours to bypass setup.
- Add an appointment-required attribute only if available and true, and explain
  the arrangement in the description, relevant service entries, and website.
- Set holiday/special hours when applicable, including temporary pickup
  schedules. Keep seasonal order deadlines separate from hours.
- Add original opening date, accessibility, payment methods, pickup/delivery,
  and other attributes only when confirmed. Do not imply wheelchair access,
  on-site shopping, card payments, or delivery that has not been checked.

## 5. Complete Google's Verification

Google chooses which methods are available. It may offer video recording,
phone/SMS, email, live video, mail, or another flow, and may require more than
one method. You cannot assume postcard or phone verification will be offered.
Do not change the business model or create a second listing to obtain an
easier method.

### Prepare legitimate evidence

Use the requirements shown for this specific profile. For a workshop, useful
evidence may include:

- Location context: nearby road signs, building number, entrance, and the
  permanent signage required for a displayed location.
- Real operations: the cake workspace, baking/decorating equipment, current
  work, branded packaging, or other relevant business materials.
- Management/control: unlocking the premises, accessing staff-only areas,
  equipment, or other evidence the recorder is authorized to manage the business.
- Business documents if requested, with consistent genuine details.
  A legal proprietor name can differ from the brand; keep truthful documents
  that establish the relationship rather than editing documents to match.

For video verification, follow the on-screen recording flow, continuity,
length, location, and upload instructions. Do not assume an edited promotional
video or a gallery photo is acceptable. Never stage a storefront or film
customer faces, private orders, passwords, financial details, or sensitive
documents unnecessarily.

For code-based methods, receive the code through the offered channel and
enter it only in Google's own interface. Do not publish codes or give them to
unsolicited callers, agencies, or supposed Google representatives.

Submit once and monitor the status and account notifications. Follow Google's
stated processing period rather than promising a fixed approval date. Avoid
unnecessary name/address/category changes during review; required corrections
can trigger reverification.

If asked for more evidence, provide what Google requests. If suspended or
ineligible, fix the policy issue and use the official appeal/support process.
Do not make replacement profiles, falsify evidence, or pay someone promising
guaranteed verification or reinstatement.

## 6. Add Helpful Content, Services, and Photos

### Business description

Write the final description in natural Polish for local customers, within the
limit shown by Google (normally 750 characters). Explain the workshop, custom
cakes, genuine occasions, personal design, and agreed pickup arrangements.
Keep it factual: no keyword lists, URLs, discount offers, unsupported awards,
or unconfirmed delivery/allergen claims.

Content draft to adapt into Polish and approve with the owner:

> Nulo Cake is Magda's custom cake workshop in Krzyszkowice. Cakes are designed
> individually for birthdays, weddings and other celebrations, with flavours,
> size and decorations agreed for each order. Contact us to discuss your event
> date, guest count and design. Collection in Krzyszkowice is arranged when
> reserving your cake.

Confirm every occasion and promise before publishing. The description should
not imply a walk-in cafe, daily stocked shop, delivery, or instant availability.

### Services, products, and action links

- If offered, add a small accurate list of services, such as custom celebration
  cakes, birthday cakes, wedding cakes, and personalized cake decoration.
  Include only currently offered work; do not create services named after
  every surrounding town.
- If product features are available and appropriate, use representative real
  cake photos and clearly explain that orders are customized. Do not present a
  portfolio cake as immediately in stock or publish a misleading fixed price.
  A Merchant Center feed is not a prerequisite for a basic GBP.
- The current offer page displays `20 PLN per portion` and says the final price
  depends on portions and decoration. Confirm this is still valid before
  using any price in GBP; it is not a `20 PLN` price for a whole cake.
- Link visitors to `https://nulocake.pl/oferta/` or
  `https://nulocake.pl/kontakt/` using fields whose purpose permits it.
  The contact form is an enquiry, not an automatic booking or checkout.
  Do not promise a confirmed slot until Magda confirms availability.
- Review any Google-surfaced third-party booking/ordering links and correct
  unauthorized or inaccurate ones through the available management/support
  flow. Enable only services the business actually uses.
- Seasonal offers need a current year, valid order deadline, real pickup date,
  and accurate availability. Do not copy dates from the Christmas graphic
  without confirming the intended season.

### Logo, cover, and launch photos

Upload a recognizable logo, a strong real cake photo as a cover candidate,
and a small selection of sharp, well-lit work. Google may choose a different
public cover photo; uploading one does not lock the result.

Include representative custom cakes, decoration details, the maker/workspace
with consent, and, for an eligible displayed location, exterior/signage and
entrance photos that help customers find it. For a hidden-address operation,
do not expose a private home through public photos or their captions.

Use original files you own or are authorized to publish, following Google's
current upload specifications. Avoid watermarked stock images, misleading
filters, AI-generated depictions presented as real cakes/premises, private
customer names, children's faces, or visible order details without permission.
Verification evidence is not public promotional content.

Optional posts can show recent work or a genuine seasonal offer. Use clear
photos, concise Polish text, valid dates, and an appropriate call-to-action.
Use the provided call button rather than placing a phone number in post text.
Posts are not a guaranteed ranking tactic; remove or update expired offers.

## 7. Connect the Website Consistently

Check the published profile against the live site, not just repository text:

1. Confirm the same real business name, direct phone, locality, and pickup
   arrangement. Address visibility must follow the decision in section 2.
2. Check the homepage, offer, gallery, and contact pages on a phone. Test the
   `tel:` link without unnecessarily placing a call. Do not submit a real
   enquiry just to check a link; that can send email and consume service quotas.
3. Review `src/config/contact.ts` and the separately written address/name in
   `src/pages/kontakt.astro`'s `Bakery` JSON-LD before any future contact change.
   Keep visible details and structured data truthful and consistent.
4. The about-page email link currently uses `nulo.cake@gmail.com`, whereas the
   main contact configuration uses `kontakt@nulocake.pl`. Confirm whether the
   Gmail address is an intentional supported alias; schedule a separate
   correction if not. Do not change GBP details to match a stale link.
5. Save the profile's real public Maps/share URL, profile ID, and review link
   from Google's interface. Do not guess a Place ID from the address.
6. Optionally schedule a separate website update for a "Find us on Google" link
   or confirmed listing-based map/directions. Check privacy before changing
   the current address-based map, particularly for a hidden-address business.

An optional tracked website link is:

```text
https://nulocake.pl/?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=profile
```

Test it before use. The site's canonical generation removes query strings,
so the canonical remains `https://nulocake.pl/`. UTM parameters alone do not
create analytics reports or measure orders: attribution needs an appropriately
configured analytics tool and any required consent. GSC is not a substitute.
Use plain production URLs elsewhere when tracking is unnecessary.

No code change or deploy is needed for basic GBP setup. Handle any website
follow-up separately through the repository's approved process.

## 8. Set Up Reviews and Safe Customer Communication

1. Once the profile supports it, use **Ask for reviews** / **Get more reviews**
   to obtain Google's direct review link and QR code if offered.
2. After a real fulfilled order, invite customers neutrally through a suitable,
   lawful channel. Example: "Thank you for your order. If you would like to
   share your experience, you can leave a Google review here: [review link]."
   Adapt the message into Polish; do not send messages as part of this setup.
3. Invite customers consistently, not only those who privately report being
   happy. Do not filter unhappy customers away from the review link.
4. Never buy reviews, reward them with discounts/free cake, request five stars,
   offer compensation for editing/removing criticism, or use fake, employee,
   family/conflict-of-interest accounts. Ask only for genuine experiences.
5. Reply politely to positive and negative reviews. Do not reveal private
   order details, children's names, dietary/health information, or contact
   information; move order-specific resolution to a private channel.
6. Report reviews only when they violate policy. Disagreement or a low rating
   alone is not grounds for removal.

The testimonials in `src/config/homeTestimonials.ts` do not establish that
those customers posted Google reviews. Do not republish them as reviews on
customers' behalf or claim a Google rating/review count that was not verified.

Monitor public questions/answers if the feature appears. Answer genuine
questions accurately; do not seed fake customer conversations. Keep any
available contact channel staffed and remove unsupported response promises.

## 9. Secure Access and Check the Public Result

- In **Business Profile settings -> People and access** or the current
  equivalent, keep the business owner as **primary owner**. Add a trusted backup
  owner if appropriate, and collaborators as **managers** unless ownership is
  genuinely required. Never share the Google account password.
- Confirm invitations are accepted. Account for any waiting period Google
  imposes on new owners before ownership transfers or sensitive actions.
  Arrange access recovery before an agency or employee leaves.
- Enable relevant email/account notifications and assign responsibility for
  pending edits, reviews, verification requests, and suggested public updates.
- Inspect the actual public result in Search and Maps, signed out where
  possible. Confirm the correct listing, phone, website destination, address
  shown/hidden as intended, pin, hours or appointment arrangement, and photos.
- Google can moderate fields separately after verification. Check pending or
  rejected edits and allow processing time; do not assume every saved field is
  already live. Avoid repeated identity changes to force an update.
- If the profile is missing, first check verification status, duplicates,
  pending review, policy restrictions, and access to the correct account.
  Use the existing profile's support/appeal route rather than starting over.

Review **Performance** when available: searches, views, website clicks, call
button interactions, and direction requests, depending on the profile type and
features offered. These are not the same as completed calls or confirmed cake
orders. Keep a separate, privacy-conscious record of enquiry/order sources.

Local visibility depends on relevance, distance, and prominence, among other
signals. Accurate categories, genuine reviews, useful content, and a consistent
website help customers; no one can guarantee first position. Service areas,
frequent posts, or keyword-stuffed names do not override distance or policy.

## 10. Completion and Maintenance Checklist

- [ ] Owner confirms business facts, eligibility, and real-world brand name.
- [ ] Location/service-area/hybrid decision and address privacy are documented.
- [ ] Existing listing claimed/recovered, or one eligible new profile created.
- [ ] Category, phone, website, map pin, hours/appointments, and attributes checked.
- [ ] Verification completed, or its pending status/blocker recorded honestly.
- [ ] Description, relevant services, current prices, and authorized photos added.
- [ ] Website consistency, optional links, and any address-privacy gaps reviewed.
- [ ] Review link saved and neutral, non-incentivized review process agreed.
- [ ] Primary owner, collaborator access, notifications, and backup plan confirmed.
- [ ] Public Search/Maps result inspected and outstanding moderation issues noted.

Record the public profile URL, profile ID, setup date, owner/manager roles,
verification status, selected model, and remaining actions in normal team notes.
Do not commit verification codes, private evidence, personal account recovery
details, or customer data. A pending verification is not a completed launch.

During launch, check status and suggested changes frequently. Thereafter,
check reviews and enquiries several times a week, and details/performance
monthly. Update special hours before holidays and offers before deadlines.
Recheck eligibility, privacy, pin, and verification requirements before any
move or business-model change. Do not create a new listing for a website update.

## Official References

Use these to confirm current policy and available flows. They were not fetched
while preparing this repository-based guide:

- [Business Profile entry point](https://business.google.com/)
- [Guidelines for representing your business](https://support.google.com/business/answer/3038177)
- [Add or claim a Business Profile](https://support.google.com/business/answer/2911778)
- [Request ownership of an existing profile](https://support.google.com/business/answer/4566671)
- [Verify your business](https://support.google.com/business/answer/7107242)
- [Manage service areas](https://support.google.com/business/answer/9157481)
- [Manage owners and managers](https://support.google.com/business/answer/3403100)
- [Get more Google reviews](https://support.google.com/business/answer/3474122)
- [Maps prohibited and restricted content, including fake engagement](https://support.google.com/contributionpolicy/answer/7400114)
- [Business Profile Help and support](https://support.google.com/business/)
