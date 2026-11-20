# Direct IDX feed plan

**Date:** 2026-11-20  
**Status:** Approved direction (Jeremy chose the direct path)  
**Decision owner:** Jeremy McDonald, River City Real Estate (RCRE)  
**Audience:** the coding agent researching each MLS feed and building listings search into this custom site (React 19, TypeScript, Vite).

This is an RCRE brokerage plan for owned listing search on the custom website. It records what was decided, the four market feeds, the architecture to research and build, and open questions. Do not store credentials, passwords, API keys, or personal or borrower information in this repo. Keep feed secrets in the site host's server-side secret store or environment variables only.

Related earlier write-up: [ADR-0005](../06-decisions/adr/0005-website-and-idx.md) proposed keeping Luxury Presence and deferring an RCRE-owned IDX. This plan records the newer direction. A formal ADR can supersede 0005 later. Do not edit accepted ADRs in place.

## Decision

RCRE will go direct. Build listings search into this custom website, ingesting MLS data through each board's official feed, not through a turnkey IDX embed or hosted wrapper.

Why:

- Embed vendors such as Buying Buddy were rejected. They put a vendor widget or search UI on the page. RCRE would not own the listing frontend or a raw listings API.
- IDX Broker is a hosted wrapper. Search, results, and details stay on IDX Broker's servers, with a cloned header and footer and (for SEO) a custom subdomain such as `listings.example.com`. That is weaker than listing pages on RCRE's own domain.
- The IDX Broker API does not return the MLS listing database. It returns account data such as leads, widgets, saved links, search fields, and the office's own listings. It cannot power a custom search frontend. See [IDX Broker API](https://developers.idxbroker.com/idx-broker-api/) and [How IDX Broker works](https://support.idxbroker.com/hc/en-us/articles/34489872920347-How-Does-IDX-Broker-Work).

A single national developer account (MLS Grid, Bridge, Trestle, or Spark) cannot cover all four markets. Those boards sit on different platforms. IDX rights still come from RCRE's participation in each MLS. The qualifying broker still has to belong, authorize access, and pay any MLS fee. NEFAR is the association; the MLS is realMLS, so there is no separate NEFAR feed. Reciprocal listings visible inside an MLS system (for example Stellar showing Miami listings in Matrix) are not on that MLS's IDX website feed.

## Markets and feeds

Status below is as of 2026-11-20. Update this section when agreements move.

### GALMLS (Greater Alabama MLS, Birmingham, AL)

- **Delivery:** direct RETS and RESO Web API from Birmingham Realtors. GALMLS is not on MLS Grid, Bridge, Trestle, or Spark.
- **Licensee:** Julio Arango PLLC.
- **Fees:** $150 setup, then $45 per quarter for one client.
- **Agreements:** 2024 IDX Data Access Agreement and 2026 Standard Third-Party Data Access Agreement (TPDAA).
- **Status:** awaiting the licensee's signed 2024 IDX Data Access Agreement and 2026 TPDAA. GALMLS support ticket 118167.

### realMLS (Northeast Florida; covers NEFAR)

- **Delivery:** FBS Spark Platform (Spark API or RESO Web API). realMLS no longer issues new RETS vault requests.
- **Process:** register a Spark developer account, add a payment method, request the realMLS IDX data plan in the Spark Datamart, then the broker (and licensee, if any) approves the Datamart request. The vendor or operator needs the broker's Flexmls login name only, never a password.
- **Fees:** $75 per year to realMLS for the IDX data plan, plus about $50 per month to Spark per MLS.
- **Status:** Spark registration and Datamart request not completed. Broker approval is still required after the request is made.

### Stellar MLS (Central Florida and Puerto Rico)

- **Delivery:** RESO Web API through MLS Grid or Bridge. No RETS. Both options need a three-party agreement among the broker, the vendor or in-house developer, and Stellar.
- **Notes:** MLS Grid offers demo data without prior approval. Stellar's published $450 and $7,500 fees apply to firm internal use, VOW, and vendor-product feeds, not ordinary IDX. Confirm current IDX fees with Stellar when the request starts.
- **Status:** not started. An earlier outreach had no reply.

### Miami REALTORS (MIAMI MLS)

- **Delivery:** Bridge Interactive (preferred for this plan, and it can also serve Stellar if Stellar is taken through Bridge) or Trestle for head brokers and vendors.
- **Fees:** the member IDX feed is free with Datashare participation (one feed; up to five extra sites at $100 per year). Bridge adds no platform fee for members. Trestle at Miami is priced separately ($30 per month for the broker's own data, $100 per month for the MLS-wide feed, or $85 per month per feed for vendors).
- **Status:** not started. Confirm Datashare participation before applying.

## Architecture to research and build

Plan for **three connectors**, not one:

1. **Spark** for realMLS.
2. **Bridge** for Miami, and for Stellar if that path is chosen (otherwise MLS Grid for Stellar).
3. **GALMLS** direct RETS and/or Web API.

Normalize all three to the RESO Data Dictionary so the site can use one internal listing model. Then:

- Ingest and replicate into RCRE's own database (do not rely on live MLS queries for every page view unless a platform requires on-demand-only access).
- Incremental sync using `ModificationTimestamp` (or the equivalent field on each feed).
- Media handling: photo and virtual-tour URLs, caching or CDN rules, and any "photos may be used only on our site / do not modify" restrictions.
- A search API and custom frontend in this repo, with SEO listing and search pages on RCRE's own domain (not a vendor subdomain or iframe).
- Lead capture from search and listing pages into Follow Up Boss, which remains the incumbent CRM.
- Compliance, applied per source MLS on each listing: brokerage credit and listing-firm attribution, required logos, disclaimers and copyright notices, update frequency, data refresh limits, field restrictions, sold-data rules, and IDX versus VOW (VOW is a different license and usually sits behind a login).

Build to the strictest known refresh rule unless research shows otherwise. realMLS has asked for updates every 15 minutes. The NAR baseline is at least every 12 hours.

Suggested research and build sequence:

1. Document auth, rate limits, replication rules, IDX-allowed fields, photo rules, refresh cadence, and sandbox availability for Spark, Bridge, MLS Grid, and GALMLS.
2. Stand up sandboxes or demo feeds where they exist (Spark demo credentials after developer registration; MLS Grid demo feed).
3. Design the normalized schema and per-MLS compliance metadata.
4. Build ingestion jobs and incremental sync, starting with whichever feed is approved first.
5. Build the search API and listing pages, including attribution and disclaimers.
6. Wire lead capture to Follow Up Boss.
7. Add the remaining feeds behind the same model.

## Open research questions

Answer these from current official docs before writing production ingestion code:

- Authentication on each platform (OAuth2 client credentials, bearer tokens, API keys, or RETS user/pass) and how tokens are refreshed.
- Rate limits, quotas, and overage fees (Spark usage is billed beyond an included request allotment).
- Whether each MLS allows replication into RCRE's database, live query only, or both, and any delay or freshness rules.
- Which fields and listing statuses are allowed on an IDX website versus VOW or back-office feeds (sold data in particular).
- Photo and media hosting rules: hotlink versus store, modification bans, watermark or logo requirements.
- Required refresh cadence and maximum age of displayed data, per MLS.
- Sandbox or test-data availability and what a realistic end-to-end test looks like before live approval.
- Display, attribution, disclaimer, and logo requirements, and whether they differ on search results versus details pages.
- Estimated build plan: milestones, first feed to integrate, and what is blocked on outstanding agreements.

## Middle-path fallback

If maintaining three connectors is too heavy after credentials exist, a normalized third-party API can sit in front of those same MLS approvals:

- [SimplyRETS](https://simplyrets.com/faq): RCRE must already have RETS or RESO Web API credentials from each MLS. SimplyRETS then maps them into one developer API. Plans start at $49 to $199 per month, plus a $99 connection fee per feed and $25 to $100 per month per extra feed.
- [Repliers](https://repliers.com/plans-and-pricing): lists all four MLSs. Plans start at $199 per month per MLS, with no setup fee. Multi-MLS pricing is a custom quote.

Those options still need per-MLS approval. They do not replace broker participation or the agreements above.

## Source links

- [MLS Grid FAQ](https://www.mlsgrid.com/faq)
- [Bridge Interactive platform FAQ](https://www.bridgedataoutput.com/docs/platform/FAQ)
- [Spark: how to set up API access](https://www.sparkplatform.com/docs/overview/set_up_access)
- [Spark API pricing](https://www.sparkapi.io/pricing/)
- [realMLS Spark transition](https://www.realmls.com/realmls-transition-to-spark-api-for-listing-data/)
- [Stellar MLS data delivery](https://www.stellarmls.com/data-delivery)
- [Miami REALTORS IDX and API](https://www.miamirealtors.com/mls/webapi/)
- [Miami IDX and API pricing](https://www.miamirealtors.com/mls/webapi/pricing/)
- [SimplyRETS FAQ](https://simplyrets.com/faq)
- [Repliers plans and pricing](https://repliers.com/plans-and-pricing/)
- [IDX Broker API](https://developers.idxbroker.com/idx-broker-api/)
- [How IDX Broker works](https://support.idxbroker.com/hc/en-us/articles/34489872920347-How-Does-IDX-Broker-Work)
- [IDX Broker SEO (subdomain wrappers)](https://support.idxbroker.com/hc/en-us/articles/34489784853659-Search-Engine-Optimization-SEO)
